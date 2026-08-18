#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int main() {
    int arreglo[10];
    srand(time(0));

    // Rellenar el arreglo con números aleatorios
    for (int i = 0; i < 10; i++) {
        arreglo[i] = rand() % 10; // Números aleatorios entre 0 y 9
    }

    // Buscar números iguales a 4 e imprimir la posición
    for (int i = 0; i < 10; i++) {
        if (arreglo[i] == 4) {
            printf("Número 4 encontrado en la posición %d\n", i);
        }
    }

    return 0;
}