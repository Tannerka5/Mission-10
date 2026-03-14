using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace BowlingLeagueAPI.Models;

[Table("Teams")]
public class Team
{
    [Key]
    public int TeamID { get; set; }

    public string? TeamName { get; set; }
    public int CaptainID { get; set; }
}
