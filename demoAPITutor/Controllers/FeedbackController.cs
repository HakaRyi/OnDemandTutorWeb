
using demoAPITutor.DTOs.Request;
using demoAPITutor.DTOs.Response;
using demoAPITutor.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;


namespace demoAPITutor.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class FeedbackController : ControllerBase
    {
        private readonly IFeedbackService _feedbackService;

        public FeedbackController(IFeedbackService feedbackService)
        {
            _feedbackService = feedbackService;
        }

       
        [HttpGet("all")]
        [Authorize (Roles = "Admin")]
        public async Task<ActionResult<IEnumerable<FeedbackResponse>>> GetAllFeedbacks()
        {
            try
            {
                var feedbacks = await _feedbackService.GetAllFeedbacksAsync();
                return Ok(feedbacks);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = ex.Message, inner = ex.InnerException?.Message });
            }
        }

     
        [HttpGet("{id}")]
        [Authorize]
        public async Task<ActionResult<FeedbackResponse>> GetFeedbackById(int id)
        {
            try
            {
                var feedback = await _feedbackService.GetFeedbackByIdAsync(id);
                if (feedback == null)
                {
                    return NotFound(new { message = $"Not found the feedback with ID: {id}" });
                }
                return Ok(feedback);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = ex.Message, inner = ex.InnerException?.Message });
            }
        }

        
        [HttpGet("student/{studentId}")]
        [Authorize]
        public async Task<ActionResult<IEnumerable<FeedbackResponse>>> GetFeedbacksByStudentId(int studentId)
        {
            try
            {
                var feedbacks = await _feedbackService.GetFeedbacksByStudentIdAsync(studentId);
                return Ok(feedbacks);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = ex.Message, inner = ex.InnerException?.Message });
            }
        }

        
        [HttpGet("tutor/{tutorId}")]
        [Authorize]
        public async Task<ActionResult<IEnumerable<FeedbackResponse>>> GetFeedbacksByTutorId(int tutorId)
        {
            try
            {
                var feedbacks = await _feedbackService.GetFeedbacksByTutorIdAsync(tutorId);
                return Ok(feedbacks);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = ex.Message, inner = ex.InnerException?.Message });
            }
        }

        [HttpGet("tutor/{tutorId}/low-rating")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<IEnumerable<FeedbackResponse>>> GetLowRatingFeedbacksByTutorId(int tutorId)
        {
            try
            {
                var feedbacks = await _feedbackService.GetLowRatingFeedbacksByTutorIdAsync(tutorId);
                return Ok(feedbacks);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = ex.Message, inner = ex.InnerException?.Message });
            }
        }

        [HttpGet("low-rating")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<IEnumerable<FeedbackResponse>>> GetLowRatingFeedbacks()
        {
            try
            {
                var feedbacks = await _feedbackService.GetLowRatingFeedbacksAsync();
                return Ok(feedbacks);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = ex.Message, inner = ex.InnerException?.Message });
            }
        }

       
        [HttpGet("tutor/{tutorId}/average-rating")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<object>> GetAverageRatingByTutorId(int tutorId)
        {
            try
            {
                var averageRating = await _feedbackService.GetAverageRatingByTutorIdAsync(tutorId);
                return Ok(new
                {
                    tutorId = tutorId,
                    averageRating = Math.Round(averageRating, 2),
                    message = averageRating == 0 ? "The tutor does not have any feedback" : "Get successfully"
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = ex.Message, inner = ex.InnerException?.Message });
            }
        }

       
        [HttpPost("create")]
        [Authorize(Roles = "Student")]
        public async Task<ActionResult<FeedbackResponse>> CreateFeedback([FromBody] CreateFeedbackRequest request)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest(ModelState);
                }

                var feedback = await _feedbackService.CreateFeedbackAsync(request);
                return CreatedAtAction(nameof(GetFeedbackById), new { id = feedback.Id }, feedback);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = ex.Message, inner = ex.InnerException?.Message });
            }
        }

        [HttpPut("update/{id}")]
        [Authorize]
        public async Task<ActionResult<FeedbackResponse>> UpdateFeedback(int id, [FromBody] UpdateFeedbackRequest request)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest(ModelState);
                }

                var feedback = await _feedbackService.UpdateFeedbackAsync(id, request);
                if (feedback == null)
                {
                    return NotFound(new { message = $"Not found the feedback with ID: {id}" });
                }

                return Ok(feedback);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = ex.Message, inner = ex.InnerException?.Message });
            }
        }

      
        [HttpDelete("delete/{id}")]
        [Authorize(Roles = "Student")]
        public async Task<ActionResult> DeleteFeedback(int id)
        {
            try
            {
                var result = await _feedbackService.DeleteFeedbackAsync(id);
                if (!result)
                {
                    return NotFound(new { message = $"Not found the feedback with ID: {id}" });
                }

                return Ok(new { message = "Deleted successfully" });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = ex.Message, inner = ex.InnerException?.Message });
            }
        }

       
    }
}