using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using BowlingLeagueAPI.Data;
using BowlingLeagueAPI.Models;

namespace BowlingLeagueAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class BowlersController : ControllerBase
{
    private readonly BowlingLeagueContext _context;

    public BowlersController(BowlingLeagueContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<BowlerDto>>> GetBowlers()
    {
        var teamFilter = new[] { "Marlins", "Sharks" };

        var bowlers = await _context.Bowlers
            .Include(b => b.Team)
            .Where(b => b.Team != null && teamFilter.Contains(b.Team.TeamName))
            .ToListAsync();

        var result = bowlers.Select(b =>
        {
            var nameParts = new[] { b.BowlerFirstName, b.BowlerMiddleInit, b.BowlerLastName }
                .Where(s => !string.IsNullOrWhiteSpace(s));

            return new BowlerDto
            {
                FullName = string.Join(" ", nameParts),
                TeamName = b.Team?.TeamName ?? "",
                Address = b.BowlerAddress ?? "",
                City = b.BowlerCity ?? "",
                State = b.BowlerState ?? "",
                Zip = b.BowlerZip ?? "",
                PhoneNumber = b.BowlerPhoneNumber ?? ""
            };
        });

        return Ok(result);
    }
}
