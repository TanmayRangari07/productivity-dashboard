function openFeatures() {
  var allElems = document.querySelectorAll(".elem");
  var fullElemPage = document.querySelectorAll(".fullElem");
  var fullElemPageBackBtn = document.querySelectorAll(".fullElem .back");

  allElems.forEach(function (elem) {
    elem.addEventListener("click", function () {
      fullElemPage[elem.id].style.display = "block";
    });
  });

  fullElemPageBackBtn.forEach(function (back) {
    back.addEventListener("click", function () {
      fullElemPage[back.id].style.display = "none";
    });
  });
}
openFeatures();

function todoList() {
  var currentTask = [];

  if (localStorage.getItem("currentTask")) {
    currentTask = JSON.parse(localStorage.getItem("currentTask"));
  } else {
    console.log("Task List Is Empty");
  }

  function renderTask() {
    let allTask = document.querySelector(".allTask");

    let sum = "";
    currentTask.forEach(function (elem, idx) {
      sum =
        sum +
        `<div class="task">
                    <h5>${elem.task} <span class=${elem.imp}>imp</span></h5>
                    <button id=${idx}> Mark as Completed </button>
                  </div>`;
    });

    allTask.innerHTML = sum;
    localStorage.setItem("currentTask", JSON.stringify(currentTask));

    document.querySelectorAll(".task button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentTask.splice(btn.id, 1);
        renderTask();
      });
    });
  }
  renderTask();

  let form = document.querySelector(".addTask form");
  let taskInput = document.querySelector(".addTask form #task-input");
  let taskDetailsInput = document.querySelector(".addTask form textarea");
  let taskCheckbox = document.querySelector(".addTask form #check");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    currentTask.push({
      task: taskInput.value,
      details: taskDetailsInput.value,
      imp: taskCheckbox.checked,
    });
    renderTask();

    taskInput.value = "";
    taskDetailsInput.value = "";
    taskCheckbox.checked = false;
  });
}
todoList();

function dailyPlanner(){
  var dayPlanData = JSON.parse(localStorage.getItem("dayPlanData")) || {};
var dayPlanner = document.querySelector(".day-planner");

var hours = Array.from(
  { length: 18 },
  (_, idx) => `${6 + idx}:00 - ${7 + idx}:00`
);

var wholeDaySum = "";
hours.forEach(function (elem, idx) {
  var savedData = (dayPlanData[idx] || '');
  wholeDaySum =
    wholeDaySum +
    `<div class="day-planner-time">
                <P>${elem}</P>
                <input id=${idx} type="text" placeholder="...." value=${savedData}>
            </div>`;
});

dayPlanner.innerHTML = wholeDaySum;

// console.log(dayPlanData);
var dayPlannerInput = document.querySelectorAll(".day-planner input");
dayPlannerInput.forEach(function (elem) {
  elem.addEventListener("input", function () {
    dayPlanData[elem.id] = elem.value;

    localStorage.setItem("dayPlanData", JSON.stringify(dayPlanData));
  });
});
}
dailyPlanner();

function motivationalQuote() {
    var motivationQuoteContent = document.querySelector('.motivation-2 h1')
    var motivationAuthor = document.querySelector('.motivation-3 h2')

    async function fetchQuote() {
        let response = await fetch('https://thequoteshub.com/api/')
        let data = await response.json()

        motivationQuoteContent.innerHTML = data.text
        motivationAuthor.innerHTML = data.author
    }

    fetchQuote()
}

motivationalQuote()

function pomodoroTimer() {


    let timer = document.querySelector('.pomo-timer h1')
    var startBtn = document.querySelector('.pomo-timer .start-timer')
    var pauseBtn = document.querySelector('.pomo-timer .pause-timer')
    var resetBtn = document.querySelector('.pomo-timer .reset-timer')
    var session = document.querySelector('.pomodoro-fullpage .session')
    var isWorkSession = true

    let totalSeconds = 25 * 60
    let timerInterval = null

    function updateTimer() {
        let minutes = Math.floor(totalSeconds / 60)
        let seconds = totalSeconds % 60

        timer.innerHTML = `${String(minutes).padStart('2', '0')}:${String(seconds).padStart('2', '0')}`
    }

    function startTimer() {
        clearInterval(timerInterval)

        if (isWorkSession) {

            timerInterval = setInterval(function () {
                if (totalSeconds > 0) {
                    totalSeconds--
                    updateTimer()
                } else {
                    isWorkSession = false
                    clearInterval(timerInterval)
                    timer.innerHTML = '05:00'
                    session.innerHTML = 'Take a Break'
                    session.style.backgroundColor = 'var(--blue)'
                    totalSeconds = 5 * 60
                }
            }, 1000)
        } else {


            timerInterval = setInterval(function () {
                if (totalSeconds > 0) {
                    totalSeconds--
                    updateTimer()
                } else {
                    isWorkSession = true
                    clearInterval(timerInterval)
                    timer.innerHTML = '25:00'
                    session.innerHTML = 'Work Session'
                    session.style.backgroundColor = 'var(--green)'
                    totalSeconds = 25 * 60
                }
            }, 1000)
        }

    }

    function pauseTimer() {
        clearInterval(timerInterval)
    }
    function resetTimer() {
        totalSeconds = 25 * 60
        clearInterval(timerInterval)
        updateTimer()

    }
    startBtn.addEventListener('click', startTimer)
    pauseBtn.addEventListener('click', pauseTimer)
    resetBtn.addEventListener('click', resetTimer)



}

pomodoroTimer()

function weatherFunctionality() {
    var apiKey = '87cf32deedd9442793a70453250305'
    var city = 'Bhopal'



    var header1Time = document.querySelector('.header-1 h1')
    var header1Date = document.querySelector('.header-1 h4')
    var header2Temp = document.querySelector('.header-2 h2')
    var header2Condition = document.querySelector('.header-2 h4')
    var precipitation = document.querySelector('.header-2 .precipitation')
    var humidity = document.querySelector('.header-2 .humidity')
    var wind = document.querySelector('.header-2 .wind')

    var data = null

    async function weatherAPICall() {
        var response = await fetch(`http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`)
        data = await response.json()

        header2Temp.innerHTML = `${data.current.temp_c}°C`
        header2Condition.innerHTML = `${data.current.condition.text}`
        wind.innerHTML = `Wind: ${data.current.wind_kph} km/h`
        humidity.innerHTML = `Humidity: ${data.current.humidity}%`
        precipitation.innerHTML = `Heat Index : ${data.current.heatindex_c}%`
    }

    weatherAPICall()


    function timeDate() {
    const totalDaysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const monthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    var date = new Date()
    var dayOfWeek = totalDaysOfWeek[date.getDay()]
    var hours = date.getHours()
    var minutes = date.getMinutes()
    var seconds = date.getSeconds()
    var tarik = date.getDate()
    var month = monthNames[date.getMonth()]
    var year = date.getFullYear()

    header1Date.innerHTML = `${tarik} ${month}, ${year}`

    // Convert to 12-hour format
    let ampm = hours >= 12 ? "PM" : "AM"
    hours = hours % 12
    hours = hours ? hours : 12  // the hour '0' should be '12'

    header1Time.innerHTML = `${dayOfWeek}, ${String(hours).padStart('2', '0')}:${String(minutes).padStart('2', '0')}:${String(seconds).padStart('2', '0')} ${ampm}`
}


    setInterval(() => {
        timeDate()
    }, 1000);

}

weatherFunctionality()


function changeTheme() {

    var theme = document.querySelector('.theme')
    var rootElement = document.documentElement

    var flag = 0
    theme.addEventListener('click', function () {

        if (flag == 0) {
            rootElement.style.setProperty('--pri', '#181C14')
            rootElement.style.setProperty('--sec', '#3C3D37')
            rootElement.style.setProperty('--tri1', '#697565')
            rootElement.style.setProperty('--tri2', '#ECDFCC')
            flag = 1
        } else if (flag == 1) {
            rootElement.style.setProperty('--pri', '#386641')
            rootElement.style.setProperty('--sec', '#819067')
            rootElement.style.setProperty('--tri1', '#EDA35A')
            rootElement.style.setProperty('--tri2', '#FEE8D9')
            flag = 2
        } else if (flag == 2) {
            rootElement.style.setProperty('--pri', '#D6A99D')
            rootElement.style.setProperty('--sec', '#415E72')
            rootElement.style.setProperty('--tri1', '#9CAFAA')
            rootElement.style.setProperty('--tri2', '#FBF3D5')
            flag = 0
        }

    })
  }

  changeTheme()


