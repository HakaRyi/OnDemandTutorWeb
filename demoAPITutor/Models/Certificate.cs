using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace demoAPITutor.Models
{
    public class Certificate
    {
        [Key]
        public short Id { get; set; }
        public string Header { get; set; }
        public string descriptions { get; set; }
        public int ProfileId { get; set; }

        [ForeignKey("ProfileId")]
        public TutorProfile TutorProfile { get; set; }
    }
}
