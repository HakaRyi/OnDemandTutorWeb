using demoAPITutor.DTOs.Request;
using demoAPITutor.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace demoAPITutor.Controllers
{
    [ApiController]
    [Route("api/Auth")]
    public class AuthController : ControllerBase
    {

        private readonly IAuthService _authService;
        private readonly IProfileService profileService;
        public AuthController(IAuthService authService, IProfileService profileService)
        {
            _authService = authService;
            this.profileService = profileService;
        }

        [HttpPost("register")]
        [AllowAnonymous] // Cho phép truy cập mà không cần xác thực
        public async Task<IActionResult> Register([FromBody] SignUpRequest request)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            try
            {
                var newUser = await _authService.RegisterUserAsync(request);
                // Trả về 201 Created với thông tin người dùng mới
                return CreatedAtAction(nameof(GetUserById), new { id = newUser.Id }, newUser);

            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { message = ex.Message });
            }
            catch (InvalidOperationException ex)
            {
                return StatusCode(500, new { message = ex.Message }); // Lỗi server
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    message = "Something occurs when you register",
                    detail = ex.Message,
                    inner = ex.InnerException?.Message
                });

            }
        }
        [HttpPost("login")]
        [AllowAnonymous]
        public async Task<IActionResult> Login([FromBody] LoginRequest request)
        {
            try
            {
                var token = await _authService.LoginAsync(request);
                return Ok(new { Token = token });
            }
            catch (Exception ex)
            {
                return BadRequest(new { Message = ex.Message });
            }
        }

        [HttpPost("logout")]
        public async Task<IActionResult> Logout()
        {
            try
            {
                var token = HttpContext.Request.Cookies["access_token"];
                if (string.IsNullOrEmpty(token))
                {
                    return Unauthorized(new { Message = "Token is required" });
                }
                await _authService.LogoutAsync();
                return Ok();
            }
            catch (Exception ex)
            {
                return BadRequest(new { Message = ex.Message });
            }
        }

        [HttpGet("me")]
        public async Task<IActionResult> Me()
        {
            var token = HttpContext.Request.Cookies["access_token"];
            if (string.IsNullOrEmpty(token)) return Unauthorized();

            var user = await _authService.GetUserResponseFromTokenAsync(token);
            if (user == null) return NotFound();

            return Ok(user);
        }

        [Authorize]
        [HttpGet("getUser/{id:int}")]
        public async Task<IActionResult> GetUserById(int id)
        {
            var user = await _authService.GetUserByIdAsync(id);
            if (user == null)
            {
                return NotFound();
            }
            return Ok(user);
        }

        [Authorize]
        [HttpGet("getUser/{name:alpha}")]
        public async Task<IActionResult> GetAllUserByName(string name)
        {
            var users = await _authService.GetAllUserByNameAsync(name);
            if (users == null)
            {
                return NotFound();
            }
            return Ok(users);
        }

        [HttpGet("googleLogin")]
        [AllowAnonymous]
        public async Task<IActionResult> GoogleLogin()
        {
            var code = Request.Query["code"].ToString();
            if (string.IsNullOrEmpty(code))
            {
                return BadRequest(new { Message = "Authorization code is missing" });
            }

            try
            {
                var token = await _authService.GoogleLoginAsync(code);
                // Redirect về frontend với token trong query string
                return Redirect($"https://127.0.0.1:5500/dashboard.html?token={Uri.EscapeDataString(token)}");
            }
            catch (Exception ex)
            {
                return BadRequest(new { Message = ex.Message });
            }
        }


        [HttpGet("profile")]
        [Authorize]
        public async Task<IActionResult> GetProfile()
        {
            var token = HttpContext.Request.Cookies["access_token"];
            if (string.IsNullOrEmpty(token))
            {
                return Unauthorized(new { Message = "Token is required" });
            }
            try
            {
                var userProfile = await _authService.GetProfile(token);
                return Ok(userProfile);
            }
            catch (Exception ex)
            {
                return BadRequest(new { Message = ex.Message });
            }
        }
        [HttpGet("allUser")]
        [Authorize]
        public async Task<IActionResult> GetAllUser()
        {
            try
            {
                var users = await _authService.GetAll();
                return Ok(users);
            }
            catch (Exception ex)
            {
                return BadRequest(new { Message = ex.Message });
            }
        }
        [HttpGet("allTutors")]
        [Authorize]
        public async Task<IActionResult> GetAllTutors()
        {
            try
            {
                var tutors = await _authService.GetTutors();
                return Ok(tutors);
            }
            catch (Exception ex)
            {
                return BadRequest(new { Message = ex.Message });
            }
        }

        [HttpGet("listTutors")]
        [AllowAnonymous]
        public async Task<IActionResult> GetListTutors()
        {
            try
            {
                var tutors = await _authService.GetTutors();
                return Ok(tutors);
            }
            catch (Exception ex)
            {
                return BadRequest(new { Message = ex.Message });
            }
        }

        [HttpGet("allStudents")]
        [Authorize]
        public async Task<IActionResult> GetAllStudents()
        {
            try
            {
                var tutors = await _authService.GetStudents();
                return Ok(tutors);
            }
            catch (Exception ex)
            {
                return BadRequest(new { Message = ex.Message });
            }
        }

        [HttpPut("me")]
        [Authorize]
        public async Task<IActionResult> UpdateUser([FromBody] UpdateProfile updateProfile)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }
            try
            {
                var userIdClaim = User.FindFirst("UserId");
                if (userIdClaim == null)
                    return Unauthorized();
                if (!int.TryParse(userIdClaim.Value, out var userId))
                {
                    return BadRequest(new { Message = "Invalid UserId in token." });
                }
                var id = int.Parse(userIdClaim.Value);
                await profileService.UpdateAsync(updateProfile, id);

                return Ok(new { Message = "Profile updated successfully" });
            }
            catch (Exception ex)
            {
                return BadRequest(new { Message = ex.Message });
            }
        }
        [HttpPut("disable/{id}")]
        [Authorize]
        public async Task<IActionResult> DisableUser([FromRoute] int id)
        {
            try
            {
                await _authService.DisableAccount(id);
                return Ok(new { Message = "User disabled successfully" });
            }
            catch (Exception ex)
            {
                return BadRequest(new { Message = ex.Message });
            }
        }
    }
}