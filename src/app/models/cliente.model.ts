export interface Cliente {
  idCliente: string;
  genero?: string;
  nombre: string;
  correoElectronico: string;
  direccion?: string;
  pago?: Pago;
  pedidos?: Pedido[];
}

export interface Pago {
  idPago: string;
  monto?: number;
  fechaPago?: string;
  metodoPago?: string;
}

export interface Pedido {
  idPedido: string;
  precio: number;
  categoria: string;
  lugarEntrega: string;
  estado?: Estado;
  fechaPedido?: FechaPedido;
  cliente?: Cliente;
  producto?: Producto;
}

export interface Estado {
  idEstado?: string;
  nombre?: string;
}

export interface FechaPedido {
  idFechaPedido?: string;
  fecha?: string;
}

export interface Producto {
  idProducto: string;
  nombre?: string;
  precio?: number;
  cantidad?: number;
  resena?: string;
  categoria?: string;
}
