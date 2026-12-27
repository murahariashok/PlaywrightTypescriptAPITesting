import {test, expect} from '@playwright/test';

test('post call with example with token', async({request})=>{

    const authdata = {username: 'admin', password: 'password123'};
    const response = await request.post('https://restful-booker.herokuapp.com/auth',
        {headers: {'Content-Type': 'application/json'}, data:authdata} );

    const responsejson = await response.json();
    console.log("Response JSON: ", responsejson);
    const token = responsejson.token;
    console.log("Token: ", token);
    expect(token).not.toBeNull();  

    const statuscode = await response.status();
    console.log("Status Code: ", statuscode);
});


test('post call with example booking ID', async({request})=>{

    const userdata = {
    "firstname" : "Ashok",
    "lastname" : "kumar",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-02-01"
    },
    "additionalneeds" : "Breakfast"
    };

    const response = await request.post('https://restful-booker.herokuapp.com/booking',
        {headers: {'Content-Type': 'application/json'}, data:userdata} );

    const responsestatus = await response.status();
    console.log("Response Status: ", responsestatus);
    expect(responsestatus).toBe(200);

    const responsejson = await response.json();
    console.log("Response JSON: ", responsejson);
    const bookingid = responsejson.bookingid;
    console.log("Booking ID: ", bookingid);
    expect(bookingid).not.toBeNull();  
    
    expect(responsejson.booking.firstname).toBe("Ashok");
    expect(responsejson.booking.lastname).toBe("kumar");

    
});