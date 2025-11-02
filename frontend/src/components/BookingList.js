import React, {useState,useEffect} from 'react';
export default function BookingList({user}){
  const [list,setList]=useState([]);
  useEffect(()=>{ fetch(`http://localhost:4000/api/bookings/${user.userId}`).then(r=>r.json()).then(setList); },[]);
  return (<div><h5>Booking History</h5>
    <table border='1' cellPadding='6'><thead><tr><th>User_ID</th><th>User_Name</th><th>Service_ID</th><th>Date</th><th>Slot</th><th>Type</th><th>Status</th></tr></thead>
    <tbody>{list.map(r=> <tr key={r.id}><td>{r.user_id}</td><td>{r.user_name}</td><td>{r.service_id}</td><td>{r.date_of_service}</td><td>{r.slot}</td><td>{r.service_id}</td><td>{r.status}</td></tr>)}</tbody></table>
  </div>);
}
