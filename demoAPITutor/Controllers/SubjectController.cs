using demoAPITutor.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace demoAPITutor.Controllers
{
    [ApiController]
    [Route("api/Subject")]
    public class SubjectController : ControllerBase
    {
        private readonly SubjectService _service;
        public SubjectController(SubjectService service)
        {
            _service = service;
        }

        [HttpGet]
        [Authorize]
        public async Task<IActionResult> GetAllSubject()
        {
            try
            {
                var subjects = await _service.GetAllSubjectAsync();
                return Ok(subjects);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = ex.Message });
            }
        }
    }
}
