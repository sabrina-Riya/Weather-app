let v=[];

const text=document.querySelector('#text');
const butt=document.querySelector('#ad');
const dis=document.querySelector('#dis');
butt.addEventListener(('click'),function(e){
  const st1=text.value;
  v.push(st1);
  console.log(v);
  text.value='';
  const url=`https://api.openweathermap.org/data/2.5/weather?q=${st1}&appid=c8d9a4c15aabf986e492dd48d3ddddae`
  const fet =async()=>{
    const res=await fetch(url);
    if(res.status!=200){
      console.log('couldnot fetch the data');
    }
    const dat= await res.json();
    if(dat.cod!=200){
      console.log('error loading this');

    }
    return dat;



  }
  fet().then(resolve=>{
    dis.innerHTML='';

    const q=document.createElement('h3');
    q.textContent=`City name:${resolve.name}`;
    //q.style.marginLeft='10px';
    dis.appendChild(q);

    const p=document.createElement('h4');
    p.textContent=`Timezone:${resolve.timezone}`;
    dis.appendChild(p);
    p.style.color = 'blue';
    p.style.fontSize = '24px';
    p.style.backgroundColor = 'lightyellow';
    p.style.padding = '5px';

  
    const r=document.createElement('h4');
    r.textContent=`Coordinates:${resolve.coord.lat}`;
    dis.appendChild(r);


    const s=document.createElement('h4');
    s.textContent = `Sunrise: ${new Date(resolve.sys.sunrise*1000).toLocaleTimeString()}`;
    dis.appendChild(s);

    const t=document.createElement('h4');
    t.textContent = `Sunset: ${new Date(resolve.sys.sunset*1000).toLocaleTimeString()}`;
    dis.appendChild(t);

    const u=document.createElement('h4');
    u.textContent=`Cloudy percentage: ${resolve.clouds.all}%`;
    dis.appendChild(u);

    const w=document.createElement('h4');
    w.textContent=`Humidity: ${resolve.main.humidity}%`;
    dis.appendChild(w);









  }).catch(err=>{
    dis.innerHTML=' ';
    dis.textContent=err.message;
    
    console.log('error:',err);

  })



  

})