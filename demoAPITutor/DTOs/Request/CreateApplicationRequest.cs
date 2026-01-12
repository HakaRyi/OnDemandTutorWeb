using System.ComponentModel.DataAnnotations;

namespace demoAPITutor.DTOs.Request
{
    public class CreateApplicationRequest
    {
        [Required]
        public int UserId { get; set; }
        [Required]
        public string Title { get; set; }
        [Required]
        public string Content { get; set; } 
    }
}