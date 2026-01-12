using demoAPITutor.Enums;

namespace demoAPITutor.DTOs.Request
{
    public class UpdateProfile
    {
        public string? Description { get; set; }
        public Location? Location { get; set; }
        public int? GradeId { get; set; }

        public string Username { get; set; }
        public string Email { get; set; }
        public string? PhoneNumber { get; set; }
        public int? Age { get; set; }
        public UserSex Sex { get; set; }
        public UserRole Role { get; set; }
        public string Fullname { get; set; }
        public string Address { get; set; }
        public string? AvatarUrl { get; set; }
    }
}
