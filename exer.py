
frase = input('Escreva uma frase: ')
nova_frase = []
for letra in frase:
    posicao = 0
    tamanho = len(frase)
    l = letra
    if l:
        if letra == frase[posicao+1]:        
            posicao =+1            
        else:
            nova_frase.append(letra)

    print(frase, nova_frase, nova_frase )