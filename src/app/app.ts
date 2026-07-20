import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})

export class App {

  titulo = "WebShop ";

  formulario: FormGroup;

  productos: any[] = [];


  constructor(private fb: FormBuilder) {

    this.formulario = this.fb.group({

      nombre: [
        '',
        [
          Validators.required,
          Validators.minLength(3)
        ]
      ],

      codigo: [
        '',
        [
          Validators.required,
          Validators.pattern('^[A-Za-z0-9]+$')
        ]
      ],

      categoria: [
        '',
        Validators.required
      ],

      marca: [
        '',
        Validators.required
      ],

      precio: [
        '',
        [
          Validators.required,
          Validators.min(1)
        ]
      ],

      cantidad: [
        '',
        [
          Validators.required,
          Validators.min(0)
        ]
      ],

      proveedor: [
        '',
        Validators.required
      ],

      fechaIngreso: [
        '',
        Validators.required
      ],

      garantia: [
        '',
        [
          Validators.required,
          Validators.min(0)
        ]
      ],

      descripcion: [
        '',
        [
          Validators.required,
          Validators.minLength(10)
        ]
      ]

    });

  }


  guardarProducto() {

    if (this.formulario.valid) {

      this.productos.push(
        this.formulario.value
      );

      alert("Producto guardado correctamente");

      this.formulario.reset();

    }

  }


  exportarTXT() {

    if (this.productos.length === 0) {

      alert("No hay productos registrados");

      return;

    }


    let contenido = "WEBSHOP - INVENTARIO DE PRODUCTOS TECNOLÓGICOS\n\n";


    this.productos.forEach((producto, indice) => {

      contenido += "PRODUCTO " + (indice + 1) + "\n";
      contenido += "Nombre: " + producto.nombre + "\n";
      contenido += "Código: " + producto.codigo + "\n";
      contenido += "Categoría: " + producto.categoria + "\n";
      contenido += "Marca: " + producto.marca + "\n";
      contenido += "Precio: " + producto.precio + "\n";
      contenido += "Cantidad: " + producto.cantidad + "\n";
      contenido += "Proveedor: " + producto.proveedor + "\n";
      contenido += "Fecha ingreso: " + producto.fechaIngreso + "\n";
      contenido += "Garantía: " + producto.garantia + " meses\n";
      contenido += "Descripción: " + producto.descripcion + "\n";
      contenido += "-------------------------------------\n\n";

    });


    const blob = new Blob(
      [contenido],
      {
        type: "text/plain"
      }
    );


    const url = window.URL.createObjectURL(blob);


    const enlace = document.createElement("a");

    enlace.href = url;

    enlace.download = "productos_webshop.txt";

    enlace.click();


    window.URL.revokeObjectURL(url);

  }

}