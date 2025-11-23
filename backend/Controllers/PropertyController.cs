using backend;
using backend.Models;
using Microsoft.AspNetCore.Mvc;
using System.Net;
using System.Xml.Linq;

[ApiController]
[Route("api/[controller]")]
public class PropertiesController : ControllerBase
{
    private readonly AppDbContext _db;
    public PropertiesController(AppDbContext db) { _db = db; }


    //[HttpGet("nodes")]
    //public IActionResult GetNodes()
    //{
    //    var nodes = _db.PropertyTax
    //                   .Select(p => p.Node)
    //                   .Distinct()
    //                   .ToList();

    //    return Ok(nodes);
    //}


    //[HttpGet("sectors")]
    //public IActionResult GetSectors([FromQuery] string node)
    //{
    //    var sectors = _db.PropertyTax
    //                     .Where(p => p.Node == node)
    //                     .Select(p => p.Sector)
    //                     .Distinct()
    //                     .ToList();

    //    return Ok(sectors);
    //}


    //[HttpGet("propertynos")]
    //public IActionResult GetPropertyNos([FromQuery] string node, [FromQuery] string sector)
    //{
    //    var propNos = _db.PropertyTax
    //                 .Where(p => p.Node == node && p.Sector == sector)
    //                 .Select(p => new
    //                 {
    //                     PropertyNo = p.PropertyNo,
    //                     OwnerName = p.OwnerName,
    //                     Address = p.Address,
    //                     Node = p.Node,
    //                     Sector = p.Sector

    //                 })
    //                 .Distinct()
    //                 .ToList();

    //    return Ok(propNos);
    //}
    [HttpGet("details")]
    public IActionResult GetPropertyDetails([FromQuery] string upicId)
    {
        if (string.IsNullOrWhiteSpace(upicId))
            return BadRequest("UPIC ID is required.");

        var details = _db.PropertyTax
                         .Where(p => p.UPICID == upicId)
                         .Select(p => new
                         {
                             p.PropertyNo,
                             p.OwnerName,
                             p.Node,
                             p.Sector,
                             p.Address,
                             p.Area,
                             p.MobileNo,
                             p.UPICID
                         })
                         .FirstOrDefault();

        if (details == null)
            return NotFound("No property found for this UPIC ID.");

        return Ok(details);
    }

    //[HttpGet("taxes")]
    //public IActionResult GetTaxes([FromQuery] string upicId)
    //{
    //    if (string.IsNullOrWhiteSpace(upicId))
    //        return BadRequest("UPIC ID is required");

    //    var taxes = _db.TransMast
    //                   .Where(t => t.UPICID == upicId)
    //                   .OrderByDescending(t => t.DemandDate)
    //                   .Select(t => new
    //                   {
    //                       t.TransId,
    //                       t.UPICID,
    //                       t.DemandAmount,
    //                       t.DemandDate,
    //                       t.TaxAmount,
    //                       t.Remarks
    //                   })
    //                   .ToList();

    //    if (!taxes.Any())
    //        return NotFound("No taxes found for this UPIC ID");

    //    return Ok(taxes);
    //}
    [HttpGet("taxes")]
    public IActionResult GetTaxes([FromQuery] string upicId)
    {
        var records = _db.TransMast
            .Where(t => t.UPICID == upicId)
            .OrderByDescending(t => t.DemandDate)
            .ToList();

        return Ok(records);
    }



    [HttpGet("search")]
    public IActionResult Search(
        [FromQuery] string mobile,
        [FromQuery] string upic,
        [FromQuery] string node,
        [FromQuery] string sector,
        [FromQuery] int? propertyNo)
    {
        PropertyTax prop = null;

        if (!string.IsNullOrEmpty(mobile))
        {
            prop = _db.PropertyTax.FirstOrDefault(p => p.MobileNo == mobile);
        }
        else if (!string.IsNullOrEmpty(upic))
        {
            prop = _db.PropertyTax.FirstOrDefault(p => p.UPICID == upic);
        }
        else if (!string.IsNullOrEmpty(node) && !string.IsNullOrEmpty(sector) && propertyNo.HasValue)
        {
            prop = _db.PropertyTax.FirstOrDefault(
                p => p.Node == node &&
                     p.Sector == sector &&
                     p.PropertyNo == propertyNo.Value
            );
        }

        if (prop == null)
        {
            return NotFound("Property not found");
        }

        var demand = _db.TransMast
                        .Where(t => t.UPICID == prop.UPICID)
                        .OrderByDescending(t => t.DemandDate)
                        .FirstOrDefault();

        return Ok(new
        {
            OwnerName = prop.OwnerName,
            MobileNo = prop.MobileNo,
            Node = prop.Node,
            Sector = prop.Sector,
            PropertyNo = prop.PropertyNo,
            Address = prop.Address,
            UPICID = prop.UPICID,
            TaxDemand = demand?.TaxAmount ?? 0,
            DemandDate = demand?.DemandDate
        });
    }


    [HttpPost("pay")]
    public IActionResult Pay([FromBody] PayDto dto)
    {
        // Store bill payment
        var bill = new BillTransaction
        {
            UPICID = dto.UPICID,
            PaidAmount = dto.PaidAmount,
            PaidOn = DateTime.UtcNow,
            PaymentMode = dto.PaymentMode,
            Reference = dto.Reference
        };

        _db.BillTransaction.Add(bill);
        _db.SaveChanges();

        // Fetch updated latest demand
        var demand = _db.TransMast
                        .Where(t => t.UPICID == dto.UPICID)
                        .OrderByDescending(t => t.DemandDate)
                        .FirstOrDefault();

        return Ok(new
        {
            Message = "Payment Successful",
            Bill = bill,
            LatestDemand = demand
        });
    }
}


public class PayDto
{
    public string UPICID { get; set; }
    public decimal PaidAmount { get; set; }
    public string PaymentMode { get; set; }
    public string Reference { get; set; }
}
