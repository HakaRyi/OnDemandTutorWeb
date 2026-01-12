using demoAPITutor.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace demoAPITutor.Controllers
{
    [ApiController]
    [Route("api/Grade")]
    public class GradeController : ControllerBase
    {
        private readonly GradeService _service;
        public GradeController(GradeService service)
        {
            _service = service;
        }

        [HttpGet]
        [Authorize]
        public async Task<IActionResult> GetAllGrade()
        {
            try
            {
                var grades = await _service.GetAllGradetAsync();
                return Ok(grades);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = ex.Message });
            }
        }
    }
}
