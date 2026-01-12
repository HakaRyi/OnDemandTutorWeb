using demoAPITutor.DTOs.Request;
using demoAPITutor.DTOs.Response;
using demoAPITutor.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace demoAPITutor.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class ApplicationController : ControllerBase
    {
        private readonly IApplicationService _applicationService;

        public ApplicationController(IApplicationService applicationService)
        {
            _applicationService = applicationService;
        }

        [HttpGet("all")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> GetAll()
        {
            var result = await _applicationService.GetAllAsync();
            return Ok(result);
        }

        [HttpGet("{id}")]
        [Authorize]
        public async Task<IActionResult> GetById(int id)
        {
            var result = await _applicationService.GetByIdAsync(id);
            if (result == null) return NotFound();
            return Ok(result);
        }


        [HttpGet("my")]
        [Authorize]
        public async Task<IActionResult> GetMyApplications()
        {            
            var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier));
            var result = await _applicationService.GetByUserIdAsync(userId);
            return Ok(result);
        }

        [HttpPost("create")]
        [Authorize(Roles = "Student, Tutor")]
        public async Task<IActionResult> Create([FromBody] CreateApplicationRequest request)
        {
            var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier));
            request.UserId = userId;
            var result = await _applicationService.CreateAsync(request);
            return CreatedAtAction(nameof(GetById), new { id = result.Id }, result);
        }

        [HttpPut("handle/{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Update(int id, [FromBody] HandleApplicationRequest request)
        { 
            var success = await _applicationService.UpdateAsync(request, id);
            if (!success) return NotFound();
            return Ok(new { message = "Handle successfully" });
        }

       
        [HttpDelete("delete/{id}")]
        [Authorize(Roles="Admin")]
        public async Task<IActionResult> Delete(int id)
        {
            var success = await _applicationService.DeleteAsync(id);
            if (!success) return NotFound();
            return Ok(new { success = true, message = "Deleted successfully" });
        }
    }
}