using System;
using System.ComponentModel.DataAnnotations;
using demoAPITutor.Enums;


namespace demoAPITutor.DTOs.Response
{
    public class PostResponse
    {
        [Required]
        public int Id { get; set; }
        [Required]
        public string UserName { get; set; }
        [Required]
        public string SubjectName { get; set; }
        [Required]
        public string Title { get; set; }
        [Required]
        public string Content { get; set; }
        [Required]
        public decimal Price { get; set; }
        [Required]
        public string Address { get; set; }
        [Required]
        public string Grade { get; set; }
        public DateTime CreatedAt { get; set; } 
        [Required]
        public string PostStatus { get; set; } 

    }
}
