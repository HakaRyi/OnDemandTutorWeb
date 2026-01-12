using System.ComponentModel.DataAnnotations;

namespace demoAPITutor.DTOs.Request
{
    public class CreateFeedbackRequest
    {
        [Required]
        [Range(1, 5, ErrorMessage = "Rating must be between 1 and 5")]
        public int Rating { get; set; }

        [Required]
        [StringLength(1000, ErrorMessage = "Description cannot exceed 1000 characters")]
        public string Description { get; set; } = string.Empty;

        [Required]
        public int StudentId { get; set; }

        [Required]
        public int TutorId { get; set; }
    }
}
