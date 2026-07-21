let labels=[];
let dataPPM=[];

const ctx=document.getElementById("grafik");

const chart=new Chart(ctx,{
type:'line',
data:{
labels:labels,
datasets:[{
label:'PPM Udara',
data:dataPPM,
borderColor:'blue',
fill:false
}]
}
});

function tambahData(){

let ppm=parseInt(document.getElementById("ppm").value);
let hum=parseInt(document.getElementById("hum").value);

if(isNaN(ppm)||isNaN(hum)){
alert("Isi semua data");
return;
}

let status="";
let warna="";

if(ppm<=150){

status="🟢 Aman";
warna="green";

}
else if(ppm<=300){

status="🟡 Waspada";
warna="orange";

}
else{

status="🔴 Bahaya";
warna="red";

}

let kotak=document.getElementById("status");

kotak.innerHTML=status;
kotak.style.background=warna;

let waktu=new Date().toLocaleTimeString();

labels.push(waktu);
dataPPM.push(ppm);
chart.update();

let row=`
<tr>
<td>${waktu}</td>
<td>${ppm}</td>
<td>${hum}%</td>
<td>${status}</td>
</tr>
`;

document.getElementById("history").innerHTML+=row;

document.getElementById("ppm").value="";
document.getElementById("hum").value="";

}
