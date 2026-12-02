class CuentaBancaria:

    def __init__(self, titular, saldo=0):
        self.titular = titular
        self.__saldo = saldo # privado

    def depositar(self, monto):
        if monto <= 0:
            raise ValueError("El monto debe ser positivo")
        self.__saldo += monto

    def retirar(self, monto):
        if monto > self.__saldo:
         raise ValueError("Fondos insuficientes")
        self.__saldo -= monto

    def consultar_saldo(self):
        return self.__saldo

cuenta = CuentaBancaria ("ana, 1000000000") 
cuenta.depositar(5000)
print(cuenta.titular)
