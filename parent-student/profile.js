*{
margin:0;
padding:0;
box-sizing:border-box;
font-family:'Poppins',sans-serif;
}

body{
background:#f4f8ff;
padding:20px;
}

.header{
display:flex;
align-items:center;
gap:15px;
margin-bottom:20px;
}

.header a{
font-size:22px;
color:#2563eb;
}

.profile-card{
background:linear-gradient(135deg,#2563eb,#4f8cff);
color:white;
padding:25px;
border-radius:20px;
text-align:center;
margin-bottom:20px;
}

.profile-card img{
width:120px;
height:120px;
border-radius:50%;
border:4px solid white;
object-fit:cover;
margin-bottom:15px;
}

.profile-card p{
margin-top:10px;
}

.profile-card span{
display:inline-block;
margin-top:10px;
background:rgba(255,255,255,.2);
padding:8px 15px;
border-radius:20px;
}

.info-card{
background:white;
padding:20px;
border-radius:20px;
margin-bottom:15px;
box-shadow:0 5px 20px rgba(0,0,0,.08);
}

.info-card h3{
margin-bottom:15px;
color:#2563eb;
}

.info-row{
display:flex;
justify-content:space-between;
padding:10px 0;
border-bottom:1px solid #eee;
}

.info-row:last-child{
border-bottom:none;
}

.actions{
display:flex;
flex-direction:column;
gap:15px;
margin-top:20px;
}

.actions button{
padding:15px;
border:none;
border-radius:15px;
font-size:15px;
font-weight:600;
cursor:pointer;
}

#changePassword{
background:#2563eb;
color:white;
}

.logout{
background:#ef4444;
color:white;
}