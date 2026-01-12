using System;
using System.ComponentModel.DataAnnotations;
using demoAPITutor.Enums;
using demoAPITutor.Models;

namespace demoAPITutor.DTOs.Request
{
    public class CreatePostRequest
    {


        [Required]
        public int SubjectId { get; set; }
        [Required]
        public string Title { get; set; }
        [Required]
        public string Content { get; set; }
        [Required]
        public decimal Price { get; set; }
        [Required]
        public string Address { get; set; } 
        [Required]
        public int GradeId { get; set; }


    }
}
