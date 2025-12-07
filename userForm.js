function userForm(req, resp){
    resp.write(`
        <form action="/submit" method="post">
            <input type="text" placeholder='Enter name' name="name">
            <input type="text" placeholder='Enter Email' name="Email">
            <button>Submit</button>
            </form>`)

}
module.exports = userForm;