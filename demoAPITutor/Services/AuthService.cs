using AutoMapper;
using demoAPITutor.DTOs.Request;
using demoAPITutor.DTOs.Response;
using demoAPITutor.Helper;
using demoAPITutor.Models;
using demoAPITutor.Repositories;
using Google.Apis.Auth;
using Google.Apis.Auth.OAuth2;
using Google.Apis.Auth.OAuth2.Flows;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace demoAPITutor.Services

{
    public class AuthService : IAuthService
    {
        private readonly IUserRepository _userRepository;
        private readonly IProfileService profileService;
        private readonly IProfileRepository profileRepository;
        private readonly IMapper _mapper;
        private readonly IConfiguration _configuration;
        private readonly GoogleAuthorizationCodeFlow _flow;
        private readonly IHttpContextAccessor _httpContextAccessor;
        public AuthService(IUserRepository userRepository, IProfileRepository profileRepository, IProfileService profileService, IMapper mapper, IConfiguration configuration, IHttpContextAccessor httpContextAccessor)
        {
            _httpContextAccessor = httpContextAccessor;
            _userRepository = userRepository;
            _mapper = mapper;
            _configuration = configuration;
            this.profileService = profileService;
            this.profileRepository = profileRepository;
            _flow = new GoogleAuthorizationCodeFlow(new GoogleAuthorizationCodeFlow.Initializer
            {
                ClientSecrets = new ClientSecrets
                {
                    ClientId = _configuration["Google:ClientId"],
                    ClientSecret = _configuration["Google:ClientSecret"]
                },
                Scopes = new[] { "profile", "email", "openid" },
                DataStore = null
            });
        }
        public async Task<UserResponse> GetUserByIdAsync(int id)
        {
            var user = await _userRepository.GetByIdAsync(id);
            return new UserResponse
            {
                Id = user.Id,
                Username = user.Username,
                Email = user.Email,
                PhoneNumber = user.PhoneNumber,
                Age = user.Age,
                Sex = user.Sex.ToString(),
                Role = user.Role.ToString(),
                Fullname = user.Fullname,
                Address = user.Address,
                AvatarUrl = user.AvatarUrl,
                CreatedAt = user.CreatedAt,
                IsActive = user.IsActive,
                PRofileResponse = user.TutorProfile == null ? null : new PRofileResponse
                {
                    ProfileId = user.TutorProfile.Id,
                    FullName = user.Fullname,
                    Description = user.TutorProfile.Description,
                    Location = user.TutorProfile.Location,
                    Grade = user.TutorProfile.Grade != null ? (int?)user.TutorProfile.Grade.Id : null
                }
            };
        }

        public async Task<User> GetUserByEmailAsync(string email)
        {
            return await _userRepository.GetByEmailAsync(email);
        }

        public async Task<string> LoginAsync(LoginRequest request)
        {
            var user = await _userRepository.GetByUsernameAsync(request.Username);
            if (user == null || !BCrypt.Net.BCrypt.Verify(request.Password, user.Password))
            {
                throw new ArgumentException("Username or password is incorrect!");
            }
            var jwtToken = GenerateToken(user);

            var cookieOptions = new CookieOptions
            {
                HttpOnly = true,
                Secure = true,
                SameSite = SameSiteMode.None,
                Expires = DateTimeOffset.UtcNow.AddHours(1)
            };
            _httpContextAccessor.HttpContext.Response.Cookies.Append("access_token", jwtToken, cookieOptions);

            return jwtToken;
        }
        public string GenerateToken(User user)
        {
            var claims = new[]
            {
                new Claim("UserId", user.Id.ToString()),
                new Claim("Email", user.Email),
                new Claim("Role", user.Role.ToString()),
                new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
                new Claim(ClaimTypes.Email, user.Email),
                new Claim(ClaimTypes.Role, user.Role.ToString())
            };
            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_configuration["Jwt:Key"]));
            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);
            var token = new JwtSecurityToken(
                issuer: _configuration["Jwt:Issuer"],
                audience: _configuration["Jwt:Audience"],
                claims: claims,
                expires: DateTime.Now.AddHours(1),
                signingCredentials: creds
            );
            return new JwtSecurityTokenHandler().WriteToken(token);
        }

        public async Task<UserResponse> RegisterUserAsync(SignUpRequest request)
        {

            if (await _userRepository.IsEmailExistAsync(request.Email))
            {
                throw new ArgumentException("Email already existed!");
            }
            var user = new User
            {
                Username = request.Username,
                Email = request.Email,
                Password = PasswordHasher.HashPassword(request.Password),
                PhoneNumber = request.PhoneNumber,
                Age = request.Age,
                Sex = request.Sex,
                Role = request.Role,
                Fullname = request.Fullname,
                Address = request.Address,
                AvatarUrl = request.AvatarUrl,
                CreatedAt = DateTime.Now,
                IsActive = true,
            };
            await _userRepository.AddAsync(user);
            await profileService.AddAsync(new CreateProfileRequest(), user.Id);

            var profile = await profileRepository.GetByTutorIdAsync(user.Id);
            return new UserResponse
            {
                Id = user.Id,
                Username = user.Username,
                Email = user.Email,
                PhoneNumber = user.PhoneNumber,
                Age = user.Age,
                Sex = user.Sex.ToString(),
                Role = user.Role.ToString(),
                Fullname = user.Fullname,
                Address = user.Address,
                AvatarUrl = user.AvatarUrl,
                CreatedAt = user.CreatedAt,
                IsActive = user.IsActive,
                PRofileResponse = profile == null ? null : new PRofileResponse
                {
                    ProfileId = profile.Id,
                    FullName = user.Fullname,
                    Description = profile.Description,
                    Location = user.TutorProfile.Location,
                    Grade = user.TutorProfile.Grade != null ? (int?)user.TutorProfile.Grade.Id : null
                }
            };


        }
        public async Task<User> RegisterUserFromGoogleAsync(string email, string name) //ham nay ko can lay dau
        {
            var user = new User
            {
                Username = name,
                Email = email,
                Password = PasswordHasher.HashPassword(Guid.NewGuid().ToString()),
                Fullname = name,
                Sex = Enums.UserSex.None,
                PhoneNumber = string.Empty,
                Address = string.Empty,
                AvatarUrl = string.Empty,
                CreatedAt = DateTime.Now,
                IsActive = true,
                Role = Enums.UserRole.Student
            };
            await _userRepository.AddAsync(user);
            return user;
        }
        public async Task<string> GoogleLoginAsync(string code)
        {
            try
            {
                var redirectUri = "https://localhost:7069/api/Auth/googleLogin";
                var clientId = _configuration["Google:ClientId"];
                var clientSecret = _configuration["Google:ClientSecret"];
                // Trao đổi code để lấy token response
                var tokenResponse = await new Google.Apis.Auth.OAuth2.Flows.GoogleAuthorizationCodeFlow(
                    new Google.Apis.Auth.OAuth2.Flows.GoogleAuthorizationCodeFlow.Initializer
                    {
                        ClientSecrets = new Google.Apis.Auth.OAuth2.ClientSecrets
                        {
                            ClientId = clientId,
                            ClientSecret = clientSecret
                        },
                        Scopes = new[] { "openid", "profile", "email" },
                        DataStore = null
                    }).ExchangeCodeForTokenAsync(
                        userId: "user",
                        code: code,
                        redirectUri: redirectUri,
                        taskCancellationToken: CancellationToken.None);

                //xác thực ID Token
                var payload = await GoogleJsonWebSignature.ValidateAsync(tokenResponse.IdToken);

                var user = await _userRepository.GetByEmailAsync(payload.Email);
                if (user == null)
                {
                    user = new User
                    {
                        Username = payload.Name,
                        Email = payload.Email,
                        Password = PasswordHasher.HashPassword(Guid.NewGuid().ToString()),
                        Fullname = payload.Name,
                        Sex = Enums.UserSex.None,
                        PhoneNumber = string.Empty,
                        Address = string.Empty,
                        AvatarUrl = payload.Picture,
                        CreatedAt = DateTime.Now,
                        IsActive = true,
                        Role = Enums.UserRole.Student
                    };
                    await _userRepository.AddAsync(user);
                    await profileService.AddAsync(new CreateProfileRequest(), user.Id);
                }

                var jwtToken = GenerateToken(user);

                var cookieOptions = new CookieOptions
                {
                    HttpOnly = true,
                    Secure = true,
                    SameSite = SameSiteMode.None,
                    Expires = DateTimeOffset.UtcNow.AddHours(1)
                };
                _httpContextAccessor.HttpContext.Response.Cookies.Append("access_token", jwtToken, cookieOptions);

                return jwtToken;
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Google Login Error: {ex.Message}");
                throw new ArgumentException($"Google authentication failed: {ex.Message}");
            }
        }

        //ham lay user tu token
        public async Task<User> GetUserFromTokenAsync(string token)
        {
            var userId = await GetUserIdFromTokenAsync(token);
            var user = await _userRepository.GetByIdAsync(userId);
            return user;
        }



        public async Task<int> GetUserIdFromTokenAsync(string token)
        {
            var handler = new JwtSecurityTokenHandler();
            var jwtToken = handler.ReadJwtToken(token);
            var userIdClaim = jwtToken.Claims.FirstOrDefault(c => c.Type == "UserId");
            if (userIdClaim == null)
            {
                throw new ArgumentException("Invalid token");
            }
            int userId = int.Parse(userIdClaim.Value);
            return userId;
        }
        public async Task<UserResponse> GetProfile(string token)
        {
            var user = await GetUserFromTokenAsync(token);
            if (user == null)
            {
                throw new ArgumentException("User not found");
            }
            return new UserResponse
            {
                Id = user.Id,
                Username = user.Username,
                Email = user.Email,
                PhoneNumber = user.PhoneNumber,
                Age = user.Age,
                Sex = user.Sex.ToString(),
                Role = user.Role.ToString(),
                Fullname = user.Fullname,
                Address = user.Address,
                AvatarUrl = user.AvatarUrl,
                CreatedAt = user.CreatedAt,
                IsActive = user.IsActive,
                PRofileResponse = user.TutorProfile == null ? null : new PRofileResponse
                {
                    ProfileId = user.TutorProfile.Id,
                    FullName = user.Fullname,
                    Description = user.TutorProfile.Description,
                    Location = user.TutorProfile.Location,
                    Grade = user.TutorProfile.Grade != null ? (int?)user.TutorProfile.Grade.Id : null
                }
            };
        }

        public async Task<List<UserResponse>> GetAll()
        {
            var users = await _userRepository.GetAllAsync();
            return users.Select(user => new UserResponse
            {
                Id = user.Id,
                Username = user.Username,
                Email = user.Email,
                PhoneNumber = user.PhoneNumber,
                Age = user.Age,
                Sex = user.Sex.ToString(),
                Role = user.Role.ToString(),
                Fullname = user.Fullname,
                Address = user.Address,
                AvatarUrl = user.AvatarUrl,
                CreatedAt = user.CreatedAt,
                IsActive = user.IsActive,
                PRofileResponse = user.TutorProfile == null ? null : new PRofileResponse
                {
                    ProfileId = user.TutorProfile.Id,
                    FullName = user.Fullname,
                    Description = user.TutorProfile.Description,
                    Location = user.TutorProfile.Location,
                    Grade = user.TutorProfile.Grade != null ? (int?)user.TutorProfile.Grade.Id : null
                }
            }).ToList();

        }
        public async Task<List<UserResponse>> GetTutors()
        {
            var users = await _userRepository.GetAllActiveTutorsAsync();
            return users.Select(user => new UserResponse
            {
                Id = user.Id,
                Username = user.Username,
                Email = user.Email,
                PhoneNumber = user.PhoneNumber,
                Age = user.Age,
                Sex = user.Sex.ToString(),
                Role = user.Role.ToString(),
                Fullname = user.Fullname,
                Address = user.Address,
                AvatarUrl = user.AvatarUrl,
                CreatedAt = user.CreatedAt,
                IsActive = user.IsActive,
                PRofileResponse = user.TutorProfile == null ? null : new PRofileResponse
                {
                    ProfileId = user.TutorProfile.Id,
                    FullName = user.Fullname,

                    Description = user.TutorProfile.Description,
                    Location = user.TutorProfile.Location,
                    Grade = user.TutorProfile.Grade != null ? (int?)user.TutorProfile.Grade.Id : null
                }
            }).ToList();
        }
        public async Task<List<UserResponse>> GetStudents()
        {
            var users = await _userRepository.GetAllStudentsAsync();
            return users.Select(user => new UserResponse
            {
                Id = user.Id,
                Username = user.Username,
                Email = user.Email,
                PhoneNumber = user.PhoneNumber,
                Age = user.Age,
                Sex = user.Sex.ToString(),
                Role = user.Role.ToString(),
                Fullname = user.Fullname,
                Address = user.Address,
                AvatarUrl = user.AvatarUrl,
                CreatedAt = user.CreatedAt,
                IsActive = user.IsActive,
                PRofileResponse = user.TutorProfile == null ? null : new PRofileResponse
                {
                    ProfileId = user.TutorProfile.Id,
                    FullName = user.Fullname,
                    Description = user.TutorProfile.Description,
                    Location = user.TutorProfile.Location,
                    Grade = user.TutorProfile.Grade != null ? (int?)user.TutorProfile.Grade.Id : null
                }
            }).ToList();
        }
        public async Task<UserResponse> GetUserResponseFromTokenAsync(string token)
        {
            var userId = await GetUserIdFromTokenAsync(token);
            var user = await _userRepository.GetByIdAsync(userId);
            var response = _mapper.Map<UserResponse>(user);
            return response;
        }

        public async Task<List<UserResponse>> GetAllUserByNameAsync(string username)
        {
            var result = await _userRepository.GetAllUserByNameAsync(username);
            return result.Select(x => _mapper.Map<UserResponse>(x)).ToList();
        }

        public Task LogoutAsync()
        {
            var cookieOptions = new CookieOptions
            {
                HttpOnly = true,
                Secure = true,
                SameSite = SameSiteMode.None,
                Expires = DateTimeOffset.UtcNow.AddDays(-1)
            };

            _httpContextAccessor.HttpContext.Response.Cookies.Append("access_token", "", cookieOptions);

            return Task.CompletedTask;
        }
        public async Task DisableAccount(int id)
        {
            var acc = await _userRepository.GetByIdAsync(id);
            if (acc == null)
            {
                throw new Exception("Acc not found");
            }
            if (!acc.IsActive)
                throw new Exception("Account is already disabled");
            acc.IsActive = false;
            await _userRepository.UpdateAsync(acc);
        }
    }
}