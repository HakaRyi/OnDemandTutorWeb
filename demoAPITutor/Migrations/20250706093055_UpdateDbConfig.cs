using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace demoAPITutor.Migrations
{
    /// <inheritdoc />
    public partial class UpdateDbConfig : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Applications_User_UserId",
                table: "Applications");

            migrationBuilder.DropForeignKey(
                name: "FK_Feedbacks_User_StudentId",
                table: "Feedbacks");

            migrationBuilder.DropForeignKey(
                name: "FK_Feedbacks_User_TutorId",
                table: "Feedbacks");

            migrationBuilder.DropForeignKey(
                name: "FK_Notifications_User_UserId",
                table: "Notifications");

            migrationBuilder.DropForeignKey(
                name: "FK_Posts_Grades_GradeId",
                table: "Posts");

            migrationBuilder.DropForeignKey(
                name: "FK_Posts_Subjects_SubjectId",
                table: "Posts");

            migrationBuilder.DropForeignKey(
                name: "FK_Posts_User_UserId",
                table: "Posts");

            migrationBuilder.DropForeignKey(
                name: "FK_Requests_Posts_PostId",
                table: "Requests");

            migrationBuilder.DropForeignKey(
                name: "FK_Requests_User_ReceiverId",
                table: "Requests");

            migrationBuilder.DropForeignKey(
                name: "FK_Requests_User_StudentId",
                table: "Requests");

            migrationBuilder.DropForeignKey(
                name: "FK_TutorGrades_Grades_GradeId",
                table: "TutorGrades");

            migrationBuilder.DropForeignKey(
                name: "FK_TutorGrades_TutorProfiles_TutorProfileId",
                table: "TutorGrades");

            migrationBuilder.DropForeignKey(
                name: "FK_TutorProfiles_Grades_GradeId",
                table: "TutorProfiles");

            migrationBuilder.DropForeignKey(
                name: "FK_TutorProfiles_User_TutorId",
                table: "TutorProfiles");

            migrationBuilder.DropForeignKey(
                name: "FK_TutorSubjects_Subjects_SubjectId",
                table: "TutorSubjects");

            migrationBuilder.DropForeignKey(
                name: "FK_TutorSubjects_TutorProfiles_TutorProfileId",
                table: "TutorSubjects");

            migrationBuilder.DropPrimaryKey(
                name: "PK_TutorProfiles",
                table: "TutorProfiles");

            migrationBuilder.DropPrimaryKey(
                name: "PK_Subjects",
                table: "Subjects");

            migrationBuilder.DropPrimaryKey(
                name: "PK_Requests",
                table: "Requests");

            migrationBuilder.DropPrimaryKey(
                name: "PK_Posts",
                table: "Posts");

            migrationBuilder.DropPrimaryKey(
                name: "PK_Notifications",
                table: "Notifications");

            migrationBuilder.DropPrimaryKey(
                name: "PK_Grades",
                table: "Grades");

            migrationBuilder.DropPrimaryKey(
                name: "PK_Feedbacks",
                table: "Feedbacks");

            migrationBuilder.DropPrimaryKey(
                name: "PK_Applications",
                table: "Applications");

            migrationBuilder.RenameTable(
                name: "TutorProfiles",
                newName: "TutorProfile");

            migrationBuilder.RenameTable(
                name: "Subjects",
                newName: "Subject");

            migrationBuilder.RenameTable(
                name: "Requests",
                newName: "Request");

            migrationBuilder.RenameTable(
                name: "Posts",
                newName: "Post");

            migrationBuilder.RenameTable(
                name: "Notifications",
                newName: "Notification");

            migrationBuilder.RenameTable(
                name: "Grades",
                newName: "Grade");

            migrationBuilder.RenameTable(
                name: "Feedbacks",
                newName: "Feedback");

            migrationBuilder.RenameTable(
                name: "Applications",
                newName: "Application");

            migrationBuilder.RenameIndex(
                name: "IX_TutorProfiles_TutorId",
                table: "TutorProfile",
                newName: "IX_TutorProfile_TutorId");

            migrationBuilder.RenameIndex(
                name: "IX_TutorProfiles_GradeId",
                table: "TutorProfile",
                newName: "IX_TutorProfile_GradeId");

            migrationBuilder.RenameIndex(
                name: "IX_Requests_StudentId",
                table: "Request",
                newName: "IX_Request_StudentId");

            migrationBuilder.RenameIndex(
                name: "IX_Requests_ReceiverId",
                table: "Request",
                newName: "IX_Request_ReceiverId");

            migrationBuilder.RenameIndex(
                name: "IX_Requests_PostId",
                table: "Request",
                newName: "IX_Request_PostId");

            migrationBuilder.RenameIndex(
                name: "IX_Posts_UserId",
                table: "Post",
                newName: "IX_Post_UserId");

            migrationBuilder.RenameIndex(
                name: "IX_Posts_SubjectId",
                table: "Post",
                newName: "IX_Post_SubjectId");

            migrationBuilder.RenameIndex(
                name: "IX_Posts_GradeId",
                table: "Post",
                newName: "IX_Post_GradeId");

            migrationBuilder.RenameIndex(
                name: "IX_Notifications_UserId",
                table: "Notification",
                newName: "IX_Notification_UserId");

            migrationBuilder.RenameIndex(
                name: "IX_Feedbacks_TutorId",
                table: "Feedback",
                newName: "IX_Feedback_TutorId");

            migrationBuilder.RenameIndex(
                name: "IX_Feedbacks_StudentId",
                table: "Feedback",
                newName: "IX_Feedback_StudentId");

            migrationBuilder.RenameIndex(
                name: "IX_Applications_UserId",
                table: "Application",
                newName: "IX_Application_UserId");

            migrationBuilder.AlterColumn<string>(
                name: "Title",
                table: "Notification",
                type: "nvarchar(100)",
                maxLength: 100,
                nullable: false,
                oldClrType: typeof(string),
                oldType: "nvarchar(max)");

            migrationBuilder.AlterColumn<string>(
                name: "Description",
                table: "Feedback",
                type: "nvarchar(255)",
                maxLength: 255,
                nullable: false,
                oldClrType: typeof(string),
                oldType: "nvarchar(max)");

            migrationBuilder.AlterColumn<string>(
                name: "Title",
                table: "Application",
                type: "nvarchar(100)",
                maxLength: 100,
                nullable: false,
                oldClrType: typeof(string),
                oldType: "nvarchar(max)");

            migrationBuilder.AddPrimaryKey(
                name: "PK_TutorProfile",
                table: "TutorProfile",
                column: "Id");

            migrationBuilder.AddPrimaryKey(
                name: "PK_Subject",
                table: "Subject",
                column: "Id");

            migrationBuilder.AddPrimaryKey(
                name: "PK_Request",
                table: "Request",
                column: "Id");

            migrationBuilder.AddPrimaryKey(
                name: "PK_Post",
                table: "Post",
                column: "Id");

            migrationBuilder.AddPrimaryKey(
                name: "PK_Notification",
                table: "Notification",
                column: "Id");

            migrationBuilder.AddPrimaryKey(
                name: "PK_Grade",
                table: "Grade",
                column: "Id");

            migrationBuilder.AddPrimaryKey(
                name: "PK_Feedback",
                table: "Feedback",
                column: "Id");

            migrationBuilder.AddPrimaryKey(
                name: "PK_Application",
                table: "Application",
                column: "Id");

            migrationBuilder.InsertData(
                table: "Grade",
                columns: new[] { "Id", "Name" },
                values: new object[,]
                {
                    { 1, "Grade 1" },
                    { 2, "Grade 2" },
                    { 3, "Grade 3" },
                    { 4, "Grade 4" },
                    { 5, "Grade 5" },
                    { 6, "Grade 6" },
                    { 7, "Grade 7" },
                    { 8, "Grade 8" },
                    { 9, "Grade 9" },
                    { 10, "Grade 10" },
                    { 11, "Grade 11" },
                    { 12, "Grade 12" }
                });

            migrationBuilder.InsertData(
                table: "Subject",
                columns: new[] { "Id", "Name" },
                values: new object[,]
                {
                    { 1, "Mathematics" },
                    { 2, "English" },
                    { 3, "Science" },
                    { 4, "History" },
                    { 5, "Geography" },
                    { 6, "Physics" },
                    { 7, "Chemistry" },
                    { 8, "Biology" },
                    { 9, "Literature" },
                    { 10, "Civics" },
                    { 11, "Physical Education" },
                    { 12, "Art" },
                    { 13, "Music" },
                    { 14, "Computer Science" },
                    { 15, "Technology" },
                    { 16, "Foreign Language" }
                });

            migrationBuilder.AddForeignKey(
                name: "FK_Application_User_UserId",
                table: "Application",
                column: "UserId",
                principalTable: "User",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_Feedback_User_StudentId",
                table: "Feedback",
                column: "StudentId",
                principalTable: "User",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_Feedback_User_TutorId",
                table: "Feedback",
                column: "TutorId",
                principalTable: "User",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_Notification_User_UserId",
                table: "Notification",
                column: "UserId",
                principalTable: "User",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_Post_Grade_GradeId",
                table: "Post",
                column: "GradeId",
                principalTable: "Grade",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_Post_Subject_SubjectId",
                table: "Post",
                column: "SubjectId",
                principalTable: "Subject",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_Post_User_UserId",
                table: "Post",
                column: "UserId",
                principalTable: "User",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_Request_Post_PostId",
                table: "Request",
                column: "PostId",
                principalTable: "Post",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_Request_User_ReceiverId",
                table: "Request",
                column: "ReceiverId",
                principalTable: "User",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_Request_User_StudentId",
                table: "Request",
                column: "StudentId",
                principalTable: "User",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_TutorGrades_Grade_GradeId",
                table: "TutorGrades",
                column: "GradeId",
                principalTable: "Grade",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_TutorGrades_TutorProfile_TutorProfileId",
                table: "TutorGrades",
                column: "TutorProfileId",
                principalTable: "TutorProfile",
                principalColumn: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_TutorProfile_Grade_GradeId",
                table: "TutorProfile",
                column: "GradeId",
                principalTable: "Grade",
                principalColumn: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_TutorProfile_User_TutorId",
                table: "TutorProfile",
                column: "TutorId",
                principalTable: "User",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_TutorSubjects_Subject_SubjectId",
                table: "TutorSubjects",
                column: "SubjectId",
                principalTable: "Subject",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_TutorSubjects_TutorProfile_TutorProfileId",
                table: "TutorSubjects",
                column: "TutorProfileId",
                principalTable: "TutorProfile",
                principalColumn: "Id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Application_User_UserId",
                table: "Application");

            migrationBuilder.DropForeignKey(
                name: "FK_Feedback_User_StudentId",
                table: "Feedback");

            migrationBuilder.DropForeignKey(
                name: "FK_Feedback_User_TutorId",
                table: "Feedback");

            migrationBuilder.DropForeignKey(
                name: "FK_Notification_User_UserId",
                table: "Notification");

            migrationBuilder.DropForeignKey(
                name: "FK_Post_Grade_GradeId",
                table: "Post");

            migrationBuilder.DropForeignKey(
                name: "FK_Post_Subject_SubjectId",
                table: "Post");

            migrationBuilder.DropForeignKey(
                name: "FK_Post_User_UserId",
                table: "Post");

            migrationBuilder.DropForeignKey(
                name: "FK_Request_Post_PostId",
                table: "Request");

            migrationBuilder.DropForeignKey(
                name: "FK_Request_User_ReceiverId",
                table: "Request");

            migrationBuilder.DropForeignKey(
                name: "FK_Request_User_StudentId",
                table: "Request");

            migrationBuilder.DropForeignKey(
                name: "FK_TutorGrades_Grade_GradeId",
                table: "TutorGrades");

            migrationBuilder.DropForeignKey(
                name: "FK_TutorGrades_TutorProfile_TutorProfileId",
                table: "TutorGrades");

            migrationBuilder.DropForeignKey(
                name: "FK_TutorProfile_Grade_GradeId",
                table: "TutorProfile");

            migrationBuilder.DropForeignKey(
                name: "FK_TutorProfile_User_TutorId",
                table: "TutorProfile");

            migrationBuilder.DropForeignKey(
                name: "FK_TutorSubjects_Subject_SubjectId",
                table: "TutorSubjects");

            migrationBuilder.DropForeignKey(
                name: "FK_TutorSubjects_TutorProfile_TutorProfileId",
                table: "TutorSubjects");

            migrationBuilder.DropPrimaryKey(
                name: "PK_TutorProfile",
                table: "TutorProfile");

            migrationBuilder.DropPrimaryKey(
                name: "PK_Subject",
                table: "Subject");

            migrationBuilder.DropPrimaryKey(
                name: "PK_Request",
                table: "Request");

            migrationBuilder.DropPrimaryKey(
                name: "PK_Post",
                table: "Post");

            migrationBuilder.DropPrimaryKey(
                name: "PK_Notification",
                table: "Notification");

            migrationBuilder.DropPrimaryKey(
                name: "PK_Grade",
                table: "Grade");

            migrationBuilder.DropPrimaryKey(
                name: "PK_Feedback",
                table: "Feedback");

            migrationBuilder.DropPrimaryKey(
                name: "PK_Application",
                table: "Application");

            migrationBuilder.DeleteData(
                table: "Grade",
                keyColumn: "Id",
                keyValue: 1);

            migrationBuilder.DeleteData(
                table: "Grade",
                keyColumn: "Id",
                keyValue: 2);

            migrationBuilder.DeleteData(
                table: "Grade",
                keyColumn: "Id",
                keyValue: 3);

            migrationBuilder.DeleteData(
                table: "Grade",
                keyColumn: "Id",
                keyValue: 4);

            migrationBuilder.DeleteData(
                table: "Grade",
                keyColumn: "Id",
                keyValue: 5);

            migrationBuilder.DeleteData(
                table: "Grade",
                keyColumn: "Id",
                keyValue: 6);

            migrationBuilder.DeleteData(
                table: "Grade",
                keyColumn: "Id",
                keyValue: 7);

            migrationBuilder.DeleteData(
                table: "Grade",
                keyColumn: "Id",
                keyValue: 8);

            migrationBuilder.DeleteData(
                table: "Grade",
                keyColumn: "Id",
                keyValue: 9);

            migrationBuilder.DeleteData(
                table: "Grade",
                keyColumn: "Id",
                keyValue: 10);

            migrationBuilder.DeleteData(
                table: "Grade",
                keyColumn: "Id",
                keyValue: 11);

            migrationBuilder.DeleteData(
                table: "Grade",
                keyColumn: "Id",
                keyValue: 12);

            migrationBuilder.DeleteData(
                table: "Subject",
                keyColumn: "Id",
                keyValue: 1);

            migrationBuilder.DeleteData(
                table: "Subject",
                keyColumn: "Id",
                keyValue: 2);

            migrationBuilder.DeleteData(
                table: "Subject",
                keyColumn: "Id",
                keyValue: 3);

            migrationBuilder.DeleteData(
                table: "Subject",
                keyColumn: "Id",
                keyValue: 4);

            migrationBuilder.DeleteData(
                table: "Subject",
                keyColumn: "Id",
                keyValue: 5);

            migrationBuilder.DeleteData(
                table: "Subject",
                keyColumn: "Id",
                keyValue: 6);

            migrationBuilder.DeleteData(
                table: "Subject",
                keyColumn: "Id",
                keyValue: 7);

            migrationBuilder.DeleteData(
                table: "Subject",
                keyColumn: "Id",
                keyValue: 8);

            migrationBuilder.DeleteData(
                table: "Subject",
                keyColumn: "Id",
                keyValue: 9);

            migrationBuilder.DeleteData(
                table: "Subject",
                keyColumn: "Id",
                keyValue: 10);

            migrationBuilder.DeleteData(
                table: "Subject",
                keyColumn: "Id",
                keyValue: 11);

            migrationBuilder.DeleteData(
                table: "Subject",
                keyColumn: "Id",
                keyValue: 12);

            migrationBuilder.DeleteData(
                table: "Subject",
                keyColumn: "Id",
                keyValue: 13);

            migrationBuilder.DeleteData(
                table: "Subject",
                keyColumn: "Id",
                keyValue: 14);

            migrationBuilder.DeleteData(
                table: "Subject",
                keyColumn: "Id",
                keyValue: 15);

            migrationBuilder.DeleteData(
                table: "Subject",
                keyColumn: "Id",
                keyValue: 16);

            migrationBuilder.RenameTable(
                name: "TutorProfile",
                newName: "TutorProfiles");

            migrationBuilder.RenameTable(
                name: "Subject",
                newName: "Subjects");

            migrationBuilder.RenameTable(
                name: "Request",
                newName: "Requests");

            migrationBuilder.RenameTable(
                name: "Post",
                newName: "Posts");

            migrationBuilder.RenameTable(
                name: "Notification",
                newName: "Notifications");

            migrationBuilder.RenameTable(
                name: "Grade",
                newName: "Grades");

            migrationBuilder.RenameTable(
                name: "Feedback",
                newName: "Feedbacks");

            migrationBuilder.RenameTable(
                name: "Application",
                newName: "Applications");

            migrationBuilder.RenameIndex(
                name: "IX_TutorProfile_TutorId",
                table: "TutorProfiles",
                newName: "IX_TutorProfiles_TutorId");

            migrationBuilder.RenameIndex(
                name: "IX_TutorProfile_GradeId",
                table: "TutorProfiles",
                newName: "IX_TutorProfiles_GradeId");

            migrationBuilder.RenameIndex(
                name: "IX_Request_StudentId",
                table: "Requests",
                newName: "IX_Requests_StudentId");

            migrationBuilder.RenameIndex(
                name: "IX_Request_ReceiverId",
                table: "Requests",
                newName: "IX_Requests_ReceiverId");

            migrationBuilder.RenameIndex(
                name: "IX_Request_PostId",
                table: "Requests",
                newName: "IX_Requests_PostId");

            migrationBuilder.RenameIndex(
                name: "IX_Post_UserId",
                table: "Posts",
                newName: "IX_Posts_UserId");

            migrationBuilder.RenameIndex(
                name: "IX_Post_SubjectId",
                table: "Posts",
                newName: "IX_Posts_SubjectId");

            migrationBuilder.RenameIndex(
                name: "IX_Post_GradeId",
                table: "Posts",
                newName: "IX_Posts_GradeId");

            migrationBuilder.RenameIndex(
                name: "IX_Notification_UserId",
                table: "Notifications",
                newName: "IX_Notifications_UserId");

            migrationBuilder.RenameIndex(
                name: "IX_Feedback_TutorId",
                table: "Feedbacks",
                newName: "IX_Feedbacks_TutorId");

            migrationBuilder.RenameIndex(
                name: "IX_Feedback_StudentId",
                table: "Feedbacks",
                newName: "IX_Feedbacks_StudentId");

            migrationBuilder.RenameIndex(
                name: "IX_Application_UserId",
                table: "Applications",
                newName: "IX_Applications_UserId");

            migrationBuilder.AlterColumn<string>(
                name: "Title",
                table: "Notifications",
                type: "nvarchar(max)",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "nvarchar(100)",
                oldMaxLength: 100);

            migrationBuilder.AlterColumn<string>(
                name: "Description",
                table: "Feedbacks",
                type: "nvarchar(max)",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "nvarchar(255)",
                oldMaxLength: 255);

            migrationBuilder.AlterColumn<string>(
                name: "Title",
                table: "Applications",
                type: "nvarchar(max)",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "nvarchar(100)",
                oldMaxLength: 100);

            migrationBuilder.AddPrimaryKey(
                name: "PK_TutorProfiles",
                table: "TutorProfiles",
                column: "Id");

            migrationBuilder.AddPrimaryKey(
                name: "PK_Subjects",
                table: "Subjects",
                column: "Id");

            migrationBuilder.AddPrimaryKey(
                name: "PK_Requests",
                table: "Requests",
                column: "Id");

            migrationBuilder.AddPrimaryKey(
                name: "PK_Posts",
                table: "Posts",
                column: "Id");

            migrationBuilder.AddPrimaryKey(
                name: "PK_Notifications",
                table: "Notifications",
                column: "Id");

            migrationBuilder.AddPrimaryKey(
                name: "PK_Grades",
                table: "Grades",
                column: "Id");

            migrationBuilder.AddPrimaryKey(
                name: "PK_Feedbacks",
                table: "Feedbacks",
                column: "Id");

            migrationBuilder.AddPrimaryKey(
                name: "PK_Applications",
                table: "Applications",
                column: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_Applications_User_UserId",
                table: "Applications",
                column: "UserId",
                principalTable: "User",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_Feedbacks_User_StudentId",
                table: "Feedbacks",
                column: "StudentId",
                principalTable: "User",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_Feedbacks_User_TutorId",
                table: "Feedbacks",
                column: "TutorId",
                principalTable: "User",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_Notifications_User_UserId",
                table: "Notifications",
                column: "UserId",
                principalTable: "User",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_Posts_Grades_GradeId",
                table: "Posts",
                column: "GradeId",
                principalTable: "Grades",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_Posts_Subjects_SubjectId",
                table: "Posts",
                column: "SubjectId",
                principalTable: "Subjects",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_Posts_User_UserId",
                table: "Posts",
                column: "UserId",
                principalTable: "User",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_Requests_Posts_PostId",
                table: "Requests",
                column: "PostId",
                principalTable: "Posts",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_Requests_User_ReceiverId",
                table: "Requests",
                column: "ReceiverId",
                principalTable: "User",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_Requests_User_StudentId",
                table: "Requests",
                column: "StudentId",
                principalTable: "User",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_TutorGrades_Grades_GradeId",
                table: "TutorGrades",
                column: "GradeId",
                principalTable: "Grades",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_TutorGrades_TutorProfiles_TutorProfileId",
                table: "TutorGrades",
                column: "TutorProfileId",
                principalTable: "TutorProfiles",
                principalColumn: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_TutorProfiles_Grades_GradeId",
                table: "TutorProfiles",
                column: "GradeId",
                principalTable: "Grades",
                principalColumn: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_TutorProfiles_User_TutorId",
                table: "TutorProfiles",
                column: "TutorId",
                principalTable: "User",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_TutorSubjects_Subjects_SubjectId",
                table: "TutorSubjects",
                column: "SubjectId",
                principalTable: "Subjects",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_TutorSubjects_TutorProfiles_TutorProfileId",
                table: "TutorSubjects",
                column: "TutorProfileId",
                principalTable: "TutorProfiles",
                principalColumn: "Id");
        }
    }
}
