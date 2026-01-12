using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace demoAPITutor.Models
{
    public class Grade
    {
        public int Id { get; set; }
        public string Name { get; set; } 
        public ICollection<TutorProfile> Profiles { get; set; } = new List<TutorProfile>();  
        public ICollection<TutorGrade> TutorGrades { get; set; } = new List<TutorGrade>();
        public ICollection<Post> Post { get; set; } = new List<Post>();
    }
}
