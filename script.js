const form = document.getElementById('bookingForm');

const message = document.getElementById('message');

const bookingTable = document.getElementById('bookingTable');

loadBookings();


form.addEventListener('submit', function(e){

    e.preventDefault();

    const booking = {

        name: document.getElementById('name').value,

        country: document.getElementById('country').value,

        room: document.getElementById('room').value,

        checkin: document.getElementById('checkin').value,

        checkout: document.getElementById('checkout').value,

        date: new Date().toLocaleString()

    };

    let bookings =
        JSON.parse(localStorage.getItem('bookings')) || [];

    bookings.push(booking);

    localStorage.setItem(
        'bookings',
        JSON.stringify(bookings)
    );

    addBooking(booking);

    message.innerHTML =
        "✅ Бронь успешно сохранена!";

    form.reset();

});


function addBooking(booking){

    bookingTable.innerHTML += `
    
    <tr>

        <td>${booking.name}</td>

        <td>${booking.country}</td>

        <td>${booking.room}</td>

        <td>${booking.checkin}</td>

        <td>${booking.checkout}</td>

        <td>${booking.date}</td>

    </tr>
    
    `;
}


function loadBookings(){

    let bookings =
        JSON.parse(localStorage.getItem('bookings')) || [];

    bookings.forEach(booking => {

        addBooking(booking);

    });

}