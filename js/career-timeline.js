document.addEventListener("DOMContentLoaded", function () {
  var options = {
    chart: {
      type: 'area',
      height: 350,
      toolbar: { show: false },
      zoom: { enabled: false }
    },
    series: [
      {
        name: 'Education',
        data: [
          { x: new Date('2017-08-01').getTime(), y: 0.8, label: "B.E. - Canara Engineering College" },
          { x: new Date('2021-07-31').getTime(), y: 0.8, label: "B.E. Completed" },
          { x: new Date('2023-08-01').getTime(), y: 1, label: "M.Tech - MIT Manipal" },
          { x: new Date('2025-06-01').getTime(), y: 1, label: "M.Tech Completed" }
        ]
      },
      {
        name: 'Work',
        data: [
          { x: new Date('2021-08-01').getTime(), y: 1.2, label: "TCS - Systems Engineer" },
          { x: new Date('2023-08-01').getTime(), y: 1.2, label: "TCS Completed" },
          { x: new Date('2024-06-01').getTime(), y: 1.4, label: "Dell - Graduate Intern" },
          { x: new Date('2025-06-01').getTime(), y: 1.4, label: "Dell Completed" }
        ]
      }
    //   {
    //     name: 'Gap',
    //     data: [
    //       { x: new Date('2023-08-01').getTime(), y: 0.5, label: "Gap Started" },
    //       { x: new Date('2024-06-01').getTime(), y: 0.5, label: "Gap Ended" }
    //     ]
    //   }
    ],
    markers: {
      size: 6,
      colors: ['#fff'],
      strokeColors: ['#00B8A9', '#6a5acd', '#ff4d4d'],
      hover: { size: 8 }
    },
    colors: ['#6a5acd', '#00B8A9', '#ff4d4d'], // Education, Work, Gap
    fill: {
      type: 'gradient',
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.6,
        opacityTo: 0.1,
        stops: [0, 90, 100]
      }
    },
    xaxis: {
      type: 'datetime',
      labels: { format: 'yyyy' }
    },
    tooltip: {
      custom: function({ series, seriesIndex, dataPointIndex, w }) {
        let point = w.config.series[seriesIndex].data[dataPointIndex];
        return `<div style="padding:10px;">
          <strong>${point.label}</strong><br/>
          ${new Date(point.x).toLocaleDateString()}
        </div>`;
      }
    },
    dataLabels: { enabled: false },
    stroke: { curve: 'smooth', width: 3 },
    legend: {
      position: 'top',
      horizontalAlign: 'center'
    }
  };

  var chart = new ApexCharts(document.querySelector("#careerTimeline"), options);
  chart.render();
});
