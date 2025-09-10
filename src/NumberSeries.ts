export type BaseOp = "sum" | "multiplier" | "mode" | "print"

export class NumberSeries{
    //attributomok
    private _count: number; //hany szam legyen a listaba
    private _v: number;  //generat szamok felso hatara
    protected _list:number[]; //itt taroljuk a szamokat

    //konstruktorok
    constructor(
        count:number,
        v:number,
        rng:(max: number) => number = NumberSeries.rand

    ){
        if(count <= 0)throw new Error("szamossag pozitiv egesz legyen")
        if(v <= 0)throw new Error("a felso hatar pozitiv egesz legyen")

        this._count = count
        this._v = v
        this._list = Array.from({length: count}, () => rng(v))
    }

    //property: get/set eleres
    get values(): readonly number[]{
        return this._list;

    }
    set values(arr:number[]){
        if(arr.length ===0) throw new Error("nem lehet üres a lista")
        if(!arr.every(n=>Number.isFinite(n) && n>0)) throw new Error("csak veges es pozotiv egesz lehet")
        
        this._list = [...arr]  //a lista elemeinek a masolata kerul a _list be
        this._count=arr.length
        this._v = Math.max(...arr)
    }

    //csak olvasható property-k
    get count():number{
        return this._count
    }
    get v():number{return this._v}

    //objektum metodus
    mode():number{
        const statistic: Record<number,number>={};
        for(let n of this._list){
            statistic[n] = (statistic[n] ?? 0)+1
        }

        let best = this._list[0]
        for(const k of Object.keys(statistic)){
            const key =Number(k)
            if(statistic[key]!>statistic[best!]!){
                best=key
            }
        }
        return best!
    }
    sum(){return this._list.reduce((acc,n)=>acc+n,0)}
    multiplier() {return this._list.reduce((acc,n)=>acc*n,1)}

    //ROUTER ( SWITCH-CASE)
    run(op: BaseOp ){
        switch(op){
            case "sum":
                console.log(`Összeg:${this.sum()}`);
                break
            case "multiplier":
                console.log(`szorzat: ${this.multiplier()}`);
                break
            case "mode":
                console.log(`leggyakoribb: ${this.mode()}`);
                break
            case "print":
                console.log(`kiiras`,this.values.join(", "));    
                break
            default:console.log("helytelen művelet");
        }
    }


    //statikus metódusok
    static help():void{
        console.log("elérhető műveletek:sum,multiplier,mode,print");
    }
    static rand(max:number):number{
        return Math.floor(Math.random()*max)+1
    }
}


//statikus metodusok (osztalyhoz tartozoak)
NumberSeries.help()
console.log(NumberSeries.rand(8));


//peldanyositas

const n = new NumberSeries(30,8)
console.log(n.run("print"));

console.log(n.values);
n.values = [100,1000,100,1000,100,1000]
console.log(n.run("print"));





