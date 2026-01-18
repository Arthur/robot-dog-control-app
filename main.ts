bluetooth.onBluetoothConnected(function () {
    basic.showIcon(IconNames.Happy)
})
bluetooth.onBluetoothDisconnected(function () {
    basic.showIcon(IconNames.No)
})
bluetooth.onUartDataReceived(serial.delimiters(Delimiters.NewLine), function () {
    receivedString = bluetooth.uartReadUntil(serial.delimiters(Delimiters.NewLine))
})
let receivedString = ""
let front_zero = 90
let back_zero = 75
pins.servoWritePin(AnalogPin.P0, front_zero)
pins.servoWritePin(AnalogPin.P1, back_zero)
let speed = 100
basic.showIcon(IconNames.Square)
bluetooth.startUartService()
basic.forever(function () {
    if (receivedString == "up") {
        pins.servoWritePin(AnalogPin.P0, front_zero - 20)
        basic.pause(speed)
        pins.servoWritePin(AnalogPin.P1, back_zero + 20)
        basic.pause(speed)
        pins.servoWritePin(AnalogPin.P0, front_zero + 20)
        basic.pause(speed)
        pins.servoWritePin(AnalogPin.P1, back_zero - 20)
        basic.pause(speed)
    }
    if (receivedString == "down") {
        pins.servoWritePin(AnalogPin.P0, front_zero - 20)
        basic.pause(speed)
        pins.servoWritePin(AnalogPin.P1, back_zero - 20)
        basic.pause(speed)
        pins.servoWritePin(AnalogPin.P0, front_zero + 20)
        basic.pause(speed)
        pins.servoWritePin(AnalogPin.P1, back_zero + 20)
        basic.pause(speed)
    }
    if (receivedString == "left") {
        pins.servoWritePin(AnalogPin.P0, front_zero + 20)
        basic.pause(speed)
        pins.servoWritePin(AnalogPin.P1, back_zero + 0)
        basic.pause(speed)
        pins.servoWritePin(AnalogPin.P0, front_zero - 40)
        basic.pause(speed)
        pins.servoWritePin(AnalogPin.P1, back_zero + 30)
        basic.pause(speed)
    }
    if (receivedString == "right") {
        pins.servoWritePin(AnalogPin.P0, front_zero - 20)
        basic.pause(speed)
        pins.servoWritePin(AnalogPin.P1, back_zero + 0)
        basic.pause(speed)
        pins.servoWritePin(AnalogPin.P0, front_zero + 40)
        basic.pause(speed)
        pins.servoWritePin(AnalogPin.P1, back_zero - 40)
        basic.pause(speed)
    }
    if (receivedString == "stop") {
        pins.servoWritePin(AnalogPin.P0, front_zero - 0)
        pins.servoWritePin(AnalogPin.P1, back_zero + 0)
    }
})
