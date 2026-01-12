using demoAPITutor.DTOs.Request;
using demoAPITutor.DTOs.Response;
using demoAPITutor.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace demoAPITutor.Controllers
{
    [ApiController]
    [Route("api/Post")]
    public class PostController : ControllerBase
    {
        private readonly IPostService postService;
        public PostController(IPostService postService)
        {
            this.postService = postService;
        }
        [HttpPost("create")]
        [Authorize]
        public async Task<IActionResult> CreatePost([FromBody]CreatePostRequest request)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }
            try
            {
                await postService.CreatePost(request);
                return Ok(new { message = "Post created successfully" });
                
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = ex.Message, inner = ex.InnerException?.Message });
            }
        }
        [HttpGet("token")]
        [Authorize]
        public async Task<IActionResult> GetUserIdFromToken()
        {
            try
            {
                var userId = await postService.GetAllPostByToken();
                return Ok(userId);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = ex.Message });
            }
        }
        [HttpPut("update/{id}")]
        [Authorize]
        public async Task<IActionResult> UpdatePost([FromRoute] int id, [FromBody] UpdatePostDTO request)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }
            try
            {
                await postService.UpdatePost(id,request);
                return Ok(new { message = "Post updated successfully" });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = ex.Message, inner = ex.InnerException?.Message });
            }
        }
        [HttpDelete("delete/{postId}")]
        [Authorize]
        public async Task<IActionResult> DeletePost(int postId)
        {
            try
            {
                await postService.DeletePost(postId);
                return Ok(new { message = "Post deleted successfully" });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = ex.Message });
            }
        }
        [HttpGet("{postId}")]
        [Authorize]
        public async Task<IActionResult> GetPostById(int postId)
        {
            try
            {
                var post = await postService.GetPostById(postId);
                if (post == null)
                {
                    return NotFound(new { message = "Post not found" });
                }
                return Ok(post);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = ex.Message });
            }
        }
        [HttpGet]
        [AllowAnonymous]
        public async Task<IActionResult> GetAllPosts()
        {
            try
            {
                var posts = await postService.GetAllPost();
                return Ok(posts);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = ex.Message });
            }
        }
        [HttpPut("disable/{id}")]
        [Authorize]
        public async Task<IActionResult> DisablePostStatus([FromRoute] int id)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }
            try
            {
                await postService.DisableStatus(id);
                return Ok(new { message = "Post status disabled successfully" });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = ex.Message, inner = ex.InnerException?.Message });
            }
        }
        [HttpGet("userRole")]
        [Authorize]
        public async Task<IActionResult> GetAllPostByRole()
        {
            try
            {
                var posts = await postService.GetAllPostByRole();
                return Ok(posts);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = ex.Message });
            }
        }
        //[HttpGet("search")]
        //public async Task<IActionResult> SearchPosts([FromQuery] string? keyword)
        //{
        //    var result = await postService.SearchPostsAsync(keyword);
        //    return Ok(result);
        //}

        [HttpGet("search")]
        [Authorize]
        public async Task<IActionResult> SearchPosts([FromQuery] PostSearchRequest request)
        {
            try
            {
                var result = await postService.SearchPostsAsync(request);
                return Ok(result);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = ex.Message });
            }
        }
    }

}
