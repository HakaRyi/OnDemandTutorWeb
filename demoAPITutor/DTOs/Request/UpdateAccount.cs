using demoAPITutor.Enums;
using demoAPITutor.Models;

namespace demoAPITutor.DTOs.Request
{
    public class UpdateAccount
    {
        public string Username { get; set; }
        public string Email { get; set; }
        public string Password { get; set; }
        public string? PhoneNumber { get; set; }
        public int? Age { get; set; }
        public UserSex Sex { get; set; }
        public UserRole Role { get; set; }
        public string Fullname { get; set; }
        public string Address { get; set; }
        public string? AvatarUrl { get; set; }
    }
}
