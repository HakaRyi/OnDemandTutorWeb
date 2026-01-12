using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using demoAPITutor.Enums;

namespace demoAPITutor.Models
{

    public class Post
    {
        [Key]
        public int Id { get; set; }
        public int UserId { get; set; }
        public User User { get; set; } = null!;

        public int SubjectId { get; set; }
        public Subject Subject { get; set; } = null!;
        public string Title { get; set; }
        public string Content { get; set; }
        public decimal Price { get; set; }
        public string Address { get; set; }
        public int GradeId { get; set; } 
        public Grade Grade { get; set; } = null!;
        public DateTime CreatedAt { get; set; }
        public PostStatus PostStatus { get; set; }
        public ICollection<Request> Requests { get; set; } = new List<Request>();

    }
}
