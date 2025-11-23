using System.ComponentModel.DataAnnotations;

namespace backend.Models
{
    public class TransMast
    {
        [Key]
        public int TransId { get; set; }
        public string? UPICID { get; set; }
        public decimal? DemandAmount { get; set; }   // nullable
        public DateTime? DemandDate { get; set; }    // nullable
        public string? Remarks { get; set; }         // nullable
        public int? TaxAmount { get; set; }
    }
}
