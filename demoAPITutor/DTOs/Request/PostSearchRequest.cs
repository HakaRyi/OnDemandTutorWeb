using System.ComponentModel.DataAnnotations;
using demoAPITutor.Enums;

namespace demoAPITutor.DTOs.Request
{
    public class PostSearchRequest
    {
        public string? Subject { get; set; }
        public string? Grade { get; set; }
        public string? Address { get; set; }
        public decimal? MinPrice { get; set; }
        public decimal? MaxPrice { get; set; }
        
       
    }
}
