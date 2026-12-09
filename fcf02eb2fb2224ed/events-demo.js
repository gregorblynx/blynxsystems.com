(() => {
  const dialog = document.getElementById("eventsDemo");
  const openDemo = document.getElementById("openEventsDemo");
  const main = document.getElementById("eventsDemoMain");
  const calendar = document.getElementById("eventsDemoCalendar");
  const saved = document.getElementById("eventsDemoSaved");
  const detail = document.getElementById("eventsDemoDetail");
  const storeSelect = document.getElementById("eventsDemoStore");
  const allDates = document.getElementById("eventsDemoAllDates");
  const days = document.getElementById("eventsDemoDays");
  const upcomingList = document.getElementById("eventsDemoUpcoming");
  const savedList = document.getElementById("eventsDemoSavedList");
  const noEvents = document.getElementById("eventsDemoNoEvents");
  const noSavedEvents = document.getElementById("eventsDemoNoSaved");
  const calendarLink = document.getElementById("eventsDemoCalendarLink");
  const savedLink = document.getElementById("eventsDemoSavedLink");
  const savedCount = document.getElementById("eventsDemoSavedCount");
  const back = document.getElementById("eventsDemoBack");
  const save = document.getElementById("eventsDemoSave");
  const status = document.getElementById("eventsDemoStatus");
  const eventTitle = document.getElementById("eventsDemoEventTitle");
  const eventCategory = document.getElementById("eventsDemoCategory");
  const eventWhen = document.getElementById("eventsDemoWhen");
  const eventWhere = document.getElementById("eventsDemoWhere");
  const eventAvailability = document.getElementById("eventsDemoAvailability");
  const eventDescription = document.getElementById("eventsDemoDescription");

  const stores = {
    spring: "Spring",
    shenandoah: "Shenandoah",
    pearland: "Pearland",
  };
  const events = [
    {
      id: "spring-cards", store: "spring", day: 13, time: "6:00 p.m.", spots: 12,
      title: "Card game night", category: "Trading cards",
      description: "Bring a deck or sit in on a beginner-friendly round. Store staff will explain the format and help you find a table.",
    },
    {
      id: "spring-models", store: "spring", day: 14, time: "1:00 p.m.", spots: 8,
      title: "Model building workshop", category: "Model building",
      description: "Try basic assembly and finishing techniques. Bring a small kit or ask the store team about starter options.",
    },
    {
      id: "shenandoah-paint", store: "shenandoah", day: 13, time: "11:00 a.m.", spots: 10,
      title: "Miniature painting session", category: "Miniatures",
      description: "Practice brush control and simple shading with help from the store team. All skill levels are welcome.",
    },
    {
      id: "shenandoah-cards", store: "shenandoah", day: 14, time: "3:00 p.m.", spots: 16,
      title: "Casual trading card meetup", category: "Trading cards",
      description: "Meet local players and play a few casual rounds. Ask the host for a beginner table if you are new.",
    },
    {
      id: "pearland-rc", store: "pearland", day: 12, time: "5:00 p.m.", spots: 6,
      title: "RC basics", category: "Radio control",
      description: "Get an introduction to vehicle setup, battery care, and the basics of driving an RC car.",
    },
    {
      id: "pearland-puzzles", store: "pearland", day: 14, time: "2:00 p.m.", spots: 10,
      title: "Community puzzle afternoon", category: "Puzzles",
      description: "Join a shared puzzle at the store and meet other local hobbyists. Drop in at the start to choose a table.",
    },
  ];
  const selectedEvents = new Set();
  const weekday = new Intl.DateTimeFormat("en-US", { weekday: "short" });
  const fullDate = new Intl.DateTimeFormat("en-US", {
    weekday: "long", month: "long", day: "numeric",
  });
  const calendarDay = (day) => new Date(2027, 1, day);
  const eventTime = (event) => fullDate.format(calendarDay(event.day)) + " · " + event.time;
  const availability = (event) => event.spots + " spots available";

  let selectedDay = null;
  let previousView = "calendar";
  let currentEvent = null;

  function setView(nextView) {
    calendar.hidden = nextView !== "calendar";
    saved.hidden = nextView !== "saved";
    detail.hidden = nextView !== "detail";
    main.scrollTop = 0;
  }

  function eventRow(event, fromView) {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.eventId = event.id;
    button.innerHTML = '<time><span>Feb.</span><b></b></time><span><strong></strong><small></small></span><span aria-hidden="true">→</span>';
    button.querySelector("time").dateTime = "2027-02-" + event.day;
    button.querySelector("time b").textContent = event.day;
    button.querySelector("strong").textContent = event.title;
    button.querySelector("small").textContent = fromView === "saved"
      ? event.time + " · " + stores[event.store]
      : event.time + " · " + availability(event);
    button.addEventListener("click", () => showDetail(event, fromView));
    item.append(button);
    return item;
  }

  const dateButtons = Array.from({ length: 7 }, (_, i) => {
    const day = i + 8;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "events-demo-day";
    button.innerHTML = "<span></span><strong></strong>";
    button.querySelector("span").textContent = weekday.format(calendarDay(day));
    button.querySelector("strong").textContent = day;
    button.addEventListener("click", () => {
      selectedDay = selectedDay === day ? null : day;
      renderCalendar(true);
    });
    days.append(button);
    return button;
  });

  function renderCalendar(announce = false) {
    const storeEvents = events.filter((event) => event.store === storeSelect.value);
    dateButtons.forEach((button, i) => {
      const day = i + 8;
      const hasEvents = storeEvents.some((event) => event.day === day);
      const label = fullDate.format(calendarDay(day));
      button.classList.toggle("has-events", hasEvents);
      button.setAttribute("aria-label", hasEvents ? label + ", sample event available" : label);
      button.setAttribute("aria-pressed", String(day === selectedDay));
    });

    const visibleEvents = selectedDay === null
      ? storeEvents
      : storeEvents.filter((event) => event.day === selectedDay);
    allDates.setAttribute("aria-pressed", String(selectedDay === null));
    upcomingList.replaceChildren(...visibleEvents.map((event) => eventRow(event, "calendar")));
    noEvents.hidden = visibleEvents.length > 0;
    if (announce) {
      const count = visibleEvents.length;
      status.textContent = count + (count === 1 ? " sample event" : " sample events") + " at " + stores[storeSelect.value] + ".";
    }
  }

  function renderSaved() {
    const savedEvents = events.filter((event) => selectedEvents.has(event.id));
    savedList.replaceChildren(...savedEvents.map((event) => eventRow(event, "saved")));
    noSavedEvents.hidden = savedEvents.length > 0;
  }

  function updateSaveButton() {
    const isSaved = selectedEvents.has(currentEvent.id);
    save.setAttribute("aria-pressed", String(isSaved));
    save.textContent = isSaved ? "Saved ✓" : "Save event";
    savedCount.textContent = selectedEvents.size;
    savedCount.hidden = selectedEvents.size === 0;
  }

  function showList(nextView, eventId) {
    setView(nextView);
    const isCalendar = nextView === "calendar";
    const section = isCalendar ? calendar : saved;
    const currentLink = isCalendar ? calendarLink : savedLink;
    const otherLink = isCalendar ? savedLink : calendarLink;
    currentLink.setAttribute("aria-current", "page");
    otherLink.removeAttribute("aria-current");
    if (isCalendar) {
      renderCalendar();
    } else {
      renderSaved();
    }
    const previousEvent = eventId && section.querySelector('[data-event-id="' + eventId + '"]');
    (previousEvent || section.querySelector("h3")).focus({ preventScroll: !eventId });
  }

  function showDetail(event, fromView) {
    previousView = fromView;
    currentEvent = event;
    eventTitle.textContent = event.title;
    eventCategory.textContent = event.category;
    eventWhen.textContent = eventTime(event);
    eventWhere.textContent = "HobbyTown " + stores[event.store] + ", TX";
    eventAvailability.textContent = availability(event);
    eventDescription.textContent = event.description;
    back.textContent = fromView === "saved" ? "← Back to saved events" : "← Back to calendar";
    updateSaveButton();
    setView("detail");
    eventTitle.focus({ preventScroll: true });
  }

  openDemo.addEventListener("click", () => {
    dialog.showModal();
    status.textContent = "";
    showList("calendar");
  });

  dialog.addEventListener("close", () => openDemo.focus({ preventScroll: true }));
  calendarLink.addEventListener("click", () => showList("calendar"));
  savedLink.addEventListener("click", () => showList("saved"));
  back.addEventListener("click", () => showList(previousView, currentEvent.id));
  storeSelect.addEventListener("change", () => renderCalendar(true));
  allDates.addEventListener("click", () => {
    selectedDay = null;
    renderCalendar(true);
  });
  save.addEventListener("click", () => {
    const wasSaved = selectedEvents.delete(currentEvent.id);
    if (!wasSaved) selectedEvents.add(currentEvent.id);
    updateSaveButton();
    status.textContent = wasSaved ? "Event removed from saved events." : "Event saved.";
  });
})();
