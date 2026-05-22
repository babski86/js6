function time() {
  const pcData = new Date();
  const hours = pcData.getHours();
  const m = pcData.getMinutes();
  const s = pcData.getSeconds();
  const amPm = () => (hours >= 12 ? "PM" : "AM");
  //     function () {
  //     if (hours >= 12) {
  //       return "PM";
  //     } else {
  //       return "AM";
  //     }
  //   };
  const h = hours % 12 || 12;
  const time = `${h}:${m}:${s} ${amPm()}`;
  const clock = document.querySelector(".clock");
  clock.innerHTML = time;
}
setInterval(time, 1000);
//vamateb danarchenebsac es araa sruli davaleba
