$().ready(function () {
    $("#SignUpForm").validate({
    // In 'rules' user have to specify all the
    // constraints for respective fields
    rules: {
    first_name: "required",
    last_name: "required",
   
    password: {
        required: true,
        minlength: 5
    },
    confirm_password: {
        required: true,
        minlength: 5,
        // For checking both passwords are same or not
        equalTo: "#password"
    },
    Email: {
        required: true,
        email: true
    },
    agree: "required"
    },
    // In 'messages' user have to specify message as per rules
    messages: {

    first_name: "Please enter your firstname",

    last_name: "Please enter your lastname",

   
    password: {
    required: "Please enter a password",
    minlength:"Your password must be consist of at least 5 characters"
    },
    confirm_password: {
    required:"Please enter a password",
    minlength:"Your password must be consist of at least 5",
    equalTo: " Please enter the same password as above"
    },
    agree: "Please accept our policy"
 }
 });
});