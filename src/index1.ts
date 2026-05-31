interface User{
    id: number;
    name: string;
    role:'admin'|'user'
}

const users:User[] = [
    {id:1 , name:"kone", role:"admin"},
    {id:1 , name:"kk", role:"user"}
];

function getPermission (users:User[], role:string):string[] | number[]{
 return users.filter((u) => {
    return u.role === role;
 }).map((U)=>{
    return `name: ${U.name} id: ${U.id}`;
 })
}

console.log(getPermission(users,'user'));

function paginate <T> (item:T[], page:number, limit:number):T[]{
    const start = (page-1)*limit;
    return item.slice(start, start+limit);
}

const number =[1,2,3,4,5,6,7,8,9,10];
console.log(paginate(number, 3, 3));