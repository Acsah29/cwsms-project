import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const API = "http://localhost:5000";

  // ================= STATE =================
  const [car, setCar] = useState({
    PlateNumber: "",
    CarType: "",
    CarSize: "",
    DriverName: "",
    PhoneNumber: ""
  });

  const [service, setService] = useState({
    PlateNumber: "",
    PackageNumber: "",
    ServiceDate: ""
  });

  const [payment, setPayment] = useState({
    RecordNumber: "",
    AmountPaid: "",
    PaymentDate: ""
  });

  const [services, setServices] = useState([]);
  const [report, setReport] = useState([]);

  // ================= FETCH =================
  const fetchServices = async () => {
    try {
      const res = await axios.get(`${API}/service`);
      setServices(res.data);
    } catch (err) {
      console.error("Service error:", err);
    }
  };

  const fetchReport = async () => {
    try {
      const res = await axios.get(`${API}/report`);
      setReport(res.data);
    } catch (err) {
      console.error("Report error:", err);
    }
  };

  // ================= LOAD ON START =================
  useEffect(() => {
  
  }, []);

  // ================= ADD CAR =================
  const handleCarSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/cars`, car);
      alert("Car added!");
    } catch (err) {
      console.error(err);
    }
  };

   
  const handleServiceSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/service`, service);
      fetchServices();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API}/service/${id}`);
      fetchServices();
    } catch (err) {
      console.error(err);
    }
  };

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/payment`, payment);
      fetchReport();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>CWSMS System</h1>


      <h2>Add Car</h2>
      <form onSubmit={handleCarSubmit}>
        <input placeholder="Plate" onChange={(e) => setCar({ ...car, PlateNumber: e.target.value })} />
        <input placeholder="Type" onChange={(e) => setCar({ ...car, CarType: e.target.value })} />
        <input placeholder="Size" onChange={(e) => setCar({ ...car, CarSize: e.target.value })} />
        <input placeholder="Driver" onChange={(e) => setCar({ ...car, DriverName: e.target.value })} />
        <input placeholder="Phone" onChange={(e) => setCar({ ...car, PhoneNumber: e.target.value })} />
        <button>Add Car</button>
      </form>

    
      <h2>Service</h2>
      <form onSubmit={handleServiceSubmit}>
        <input placeholder="PlateNumber" onChange={(e) => setService({ ...service, PlateNumber: e.target.value })} />
        <input placeholder="PackageNumber" onChange={(e) => setService({ ...service, PackageNumber: e.target.value })} />
        <input type="date" onChange={(e) => setService({ ...service, ServiceDate: e.target.value })} />
        <button>Add Service</button>
      </form>

      <h3>Service List</h3>
      <ul>
        {services.map((s) => (
          <li key={s.RecordNumber}>
            {s.PlateNumber} - {s.PackageName}
            <button onClick={() => handleDelete(s.RecordNumber)}>Delete</button>
          </li>
        ))}
      </ul>


      <h2>Payment</h2>
      <form onSubmit={handlePaymentSubmit}>
        <input placeholder="RecordNumber" onChange={(e) => setPayment({ ...payment, RecordNumber: e.target.value })} />
        <input placeholder="Amount" onChange={(e) => setPayment({ ...payment, AmountPaid: e.target.value })} />
        <input type="date" onChange={(e) => setPayment({ ...payment, PaymentDate: e.target.value })} />
        <button>Add Payment</button>
      </form>

      {/* ================= REPORT ================= */}
      <h2>Report</h2>
      {report.map((r, i) => (
        <p key={i}>
          {r.PlateNumber} - {r.PackageName} - {r.AmountPaid} RWF
        </p>
      ))}
    </div>
  );
}

export default App;