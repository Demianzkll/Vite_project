export function userCards(users:{name: string, age: number, email:string, city:string}[]){
    return users.map(user => `
        <div class="border p-4 border-grey-400 max-w-[400px]">
            <strong>Name: </strong> ${user.name}
            <br>
            <strong>Email: </strong> ${user.email}
            <br>
            <strong>Age: </strong> ${user.age}
            <br>
            <strong>City: </strong> ${user.city}
        </div>
        `).join('');
}