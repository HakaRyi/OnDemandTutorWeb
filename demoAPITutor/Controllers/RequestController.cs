using demoAPITutor.DTOs.Request;
using demoAPITutor.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace demoAPITutor.Controllers
{

    [ApiController]
    [Route("api/Request")]
    public class RequestController : ControllerBase
    {
        private readonly IRequestService requestService;
        public RequestController(IRequestService requestService)
        {
            this.requestService = requestService;
        }
        [HttpPost("create/{postId}")]
        [Authorize]
        public async Task<IActionResult> CreateRequest([FromBody] CreateRequestDTO requestDto, [FromRoute] int postId)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }
            try
            {
                await requestService.CreateRequestAsync(requestDto, postId);
                return Ok(new { message = "Request created successfully" });
            }
            catch (Exception ex)
            {
                if (ex.Message.Contains("You have already sent a request for this post"))
                {
                    return Conflict(new { message = ex.Message });
                }
                else if (ex.Message.Contains("Cannot send request for an inactive post"))
                {
                    return Conflict(new { message = ex.Message });
                }
                else
                {
                    return StatusCode(500, new { message = ex.Message, inner = ex.InnerException?.Message });
                }
            }
        }
        [HttpGet("all")]
        [Authorize]
        public async Task<IActionResult> GetAllRequests()
        {
            try
            {
                var requests = await requestService.GetAllRequest();
                return Ok(requests);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = ex.Message });
            }
        }
        [HttpGet("{id}")]
        [Authorize]
        public async Task<IActionResult> GetRequestById(int id)
        {
            try
            {
                var request = await requestService.GetRequestByIdAsync(id);
                if (request == null)
                {
                    return NotFound(new { message = "Request not found" });
                }
                return Ok(request);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = ex.Message });
            }
        }
        [HttpGet("myProfile")]
        [Authorize]
        public async Task<IActionResult> GetRequestByToken()
        {
            try
            {
                var request = await requestService.GetMyRequest();
                if (request == null)
                {
                    return NotFound(new { message = "Request not found" });
                }
                return Ok(request);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = ex.Message });
            }
        }
        [HttpGet("post/{postId}")]
        [Authorize]
        public async Task<IActionResult> GetRequestByPostId([FromRoute] int postId)
        {
            try
            {
                var requests = await requestService.GetRequestByPostIdAsync(postId);
                if (requests == null || !requests.Any())
                {
                    return NotFound(new { message = "No requests found for this post" });
                }
                return Ok(requests);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = ex.Message });
            }
        }
        [HttpPut("handle/{id}")]
        [Authorize]
        public async Task<IActionResult> HandleRequest([FromBody] HandleRequestDTO dto, [FromRoute] int id)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }
            try
            {
                await requestService.HandleRequest(dto, id);
                return Ok(new { message = "Request handled successfully" });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = ex.Message });
            }
        }
        [HttpDelete("{id}")]
        [Authorize]
        public async Task<IActionResult> DeleteRequest(int id)
        {
            try
            {
                await requestService.DeleteRequestAsync(id);
                return Ok(new { message = "Request deleted successfully" });
            }
            catch (Exception ex)
            {
                if (ex.Message.Contains("Cannot delete a request that has already been handled"))
                {
                    return Conflict(new { message = ex.Message });
                }
                return StatusCode(500, new { message = ex.Message });
            }
        }
    }
}
