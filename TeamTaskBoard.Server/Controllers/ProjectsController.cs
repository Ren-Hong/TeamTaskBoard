using Microsoft.AspNetCore.Mvc;

namespace TeamTaskBoard.Server.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProjectsController : ControllerBase
{
    [HttpGet]
    public ActionResult<IEnumerable<ProjectDto>> Get()
    {
        return Ok(new[]
        {
            new ProjectDto("1", "綠葉市集上線", new[]
            {
                new TaskDto(1, "測試手機版搜尋", "todo"),
                new TaskDto(2, "驗證商品圖片", "doing"),
                new TaskDto(3, "建立 Azure SQL 資料庫", "done"),
                new TaskDto(4, "檢查購物車結帳流程", "todo"),
                new TaskDto(5, "整理商城上線檢查清單", "todo"),
                new TaskDto(6, "調整商品分類圖示", "doing"),
                new TaskDto(7, "撰寫賣場操作說明", "doing"),
                new TaskDto(8, "建立測試賣場", "done"),
                new TaskDto(9, "部署商城到 Azure", "done")
            }),
            new ProjectDto("2", "團隊任務看板開發", new[]
            {
                new TaskDto(1, "規劃新增專案表單", "todo"),
                new TaskDto(2, "測試專案切換", "doing"),
                new TaskDto(3, "完成任務標題編輯", "done")
            })
        });
    }
}

public record ProjectDto(string Id, string Name, IReadOnlyList<TaskDto> Tasks);

public record TaskDto(int Id, string Title, string Status);
