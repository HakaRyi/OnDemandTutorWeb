using demoAPITutor.Enums;
using demoAPITutor.Models;

namespace demoAPITutor.DTOs.Response
{
    public class PRofileResponse
    {
        public int ProfileId { get; set; }
        public string FullName { get; set; }
        public string? Description { get; set; }
        public Location? Location { get; set; }
        public int? Grade { get; set; }
    }
}
