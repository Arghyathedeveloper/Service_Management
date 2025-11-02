import React, {useState,useEffect} from 'react';
export default function Profile({user}){
  const [profile,setProfile]=useState(null);
  useEffect(()=>{ fetch(`http://localhost:4000/api/customer/${user.userId}`).then(r=>r.json()).then(setProfile); },[]);
  if(!profile) return <div>Loading...</div>;
  return (<div><h5>Profile</h5><div>User ID: {profile.user_id}</div><div>Name: {profile.user_name}</div><div>Email: {profile.email}</div><div>Address: {profile.address}</div><div>Contact: {profile.contact_number}</div></div>);
}
