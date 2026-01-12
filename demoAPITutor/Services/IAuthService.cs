using demoAPITutor.DTOs.Request;
using demoAPITutor.DTOs.Response;
using demoAPITutor.Models;
namespace demoAPITutor.Services
{
    public interface IAuthService
    {
        Task<UserResponse> RegisterUserAsync(SignUpRequest request);
        Task<UserResponse> GetUserByIdAsync(int id);
        Task<User> GetUserByEmailAsync(string email);
        string GenerateToken(User user);
        Task<string> LoginAsync(LoginRequest request);
        Task<string> GoogleLoginAsync(string googleToken);
        Task<User> RegisterUserFromGoogleAsync(string email, string name);
        Task<int> GetUserIdFromTokenAsync(string token);
        Task<UserResponse> GetProfile(string token);
        Task<List<UserResponse>> GetAll();
        Task<List<UserResponse>> GetTutors();
        Task<List<UserResponse>> GetStudents();
        Task<UserResponse> GetUserResponseFromTokenAsync(string token);
        Task<List<UserResponse>> GetAllUserByNameAsync(string username);
        Task LogoutAsync();
        Task DisableAccount(int id);
    }
}