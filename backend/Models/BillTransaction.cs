using System.ComponentModel.DataAnnotations;

namespace backend.Models
{
    public class BillTransaction
    {
        [Key]
        public int BillId { get; set; }
        public string UPICID { get; set; }
        public decimal PaidAmount { get; set; }
        public DateTime PaidOn { get; set; }
        public string PaymentMode { get; set; }
        public string Reference { get; set; }
    }
}
