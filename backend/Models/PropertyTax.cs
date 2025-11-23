using System.ComponentModel.DataAnnotations;

namespace backend.Models
{
    public class PropertyTax
    {
        [Key]
        public int Id { get; set; }
        public string UPICID { get; set; }
        public string MobileNo { get; set; }
        public string Node { get; set; }
        public string Sector { get; set; }
        public int PropertyNo { get; set; }
        public string OwnerName { get; set; }
        public string Address { get; set; }
        public decimal Area { get; set; }
        public decimal TaxAmount { get; set; }
    }
}

