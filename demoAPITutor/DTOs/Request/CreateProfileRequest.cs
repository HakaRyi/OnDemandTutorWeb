using demoAPITutor.Enums;

namespace demoAPITutor.DTOs.Request
{
    public class CreateProfileRequest
    {
        public int PRofileId { get; set; }
        public int UserId { get; set; }
        public string? Description { get; set; }
        public Location? Location { get; set; }
        public int? GradeId { get; set; } = null!;
    }
}
