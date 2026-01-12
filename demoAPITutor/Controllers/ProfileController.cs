using demoAPITutor.DTOs.Request;
using demoAPITutor.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace demoAPITutor.Controllers
{
    [Route("api/profile")]
    [ApiController]
    [Authorize]
    public class ProfileController : ControllerBase
    {
        private readonly IAuthService _authService;
        private readonly ProfileService _profileService;

        public ProfileController(IAuthService authService, ProfileService profileService)
        {
            _authService = authService;
            _profileService = profileService;
        }

        [HttpGet("certificates")]
        public async Task<IActionResult> GetCertificates()
        {
            var token = HttpContext.Request.Cookies["access_token"];
            if (string.IsNullOrEmpty(token)) return Unauthorized();
            var user = await _authService.GetUserResponseFromTokenAsync(token);
            try
            {
                var certificates = await _profileService.GetCertificatesAsync(user.Id);
                return Ok(certificates);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        // POST api/<ProfileController>
        [HttpPost("certificate")]
        public async Task<IActionResult> Post([FromBody] CertificateDTO certificate)
        {
            var token = HttpContext.Request.Cookies["access_token"];
            if (string.IsNullOrEmpty(token)) return Unauthorized();

            var user = await _authService.GetUserResponseFromTokenAsync(token);
            try
            {
                await _profileService.AddCertificateAsync(certificate, user.Id);
                return Ok();
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        // PUT api/<ProfileController>/5
        [HttpPut("certificates")]
        public async Task<IActionResult> Put([FromBody] List<CertificateDTO> certificates)
        {
            var token = HttpContext.Request.Cookies["access_token"];
            if (string.IsNullOrEmpty(token)) return Unauthorized();

            var user = await _authService.GetUserResponseFromTokenAsync(token);
            try
            {
                await _profileService.UpdateCertificateAsync(certificates, user.Id);
                return Ok();
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        // DELETE api/<ProfileController>/5
        [HttpDelete("{id}")]
        public void Delete(int id)
        {
        }
    }
}
