export default class Telefone {
    public ddd: string
    public numero: string

    public clone(): Telefone {
        const cloned = new Telefone();
        cloned.ddd = this.ddd;
        cloned.numero = this.numero;
        return cloned;
    }
}                                                           