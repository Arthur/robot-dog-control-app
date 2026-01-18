bluetooth.onBluetoothConnected(function () {
    basic.showIcon(IconNames.Target)
})
bluetooth.onBluetoothDisconnected(function () {
    basic.showIcon(IconNames.No)
})
bluetooth.onUartDataReceived(serial.delimiters(Delimiters.NewLine), function () {
    receivedString = bluetooth.uartReadUntil(serial.delimiters(Delimiters.NewLine))
})
let receivedString = ""
let front_zero = 90
let back_zero = 90
pins.servoWritePin(AnalogPin.P0, front_zero)
pins.servoWritePin(AnalogPin.P1, back_zero)
let speed = 100
basic.showIcon(IconNames.Square)
bluetooth.startUartService()
basic.forever(function () {
    if (receivedString == "up") {
        pins.servoWritePin(AnalogPin.P0, front_zero - 120)
        pins.servoWritePin(AnalogPin.P1, back_zero + 120)
        basic.pause(speed)
        pins.servoWritePin(AnalogPin.P0, front_zero + 0)
        pins.servoWritePin(AnalogPin.P1, back_zero - 0)
    }
    if (receivedString == "down") {
        pins.servoWritePin(AnalogPin.P0, front_zero + 50)
        pins.servoWritePin(AnalogPin.P1, back_zero - 50)
        basic.pause(speed)
        pins.servoWritePin(AnalogPin.P0, front_zero + 0)
        pins.servoWritePin(AnalogPin.P1, back_zero + 0)
    }
    if (receivedString == "left") {
        pins.servoWritePin(AnalogPin.P0, front_zero - 50)
        pins.servoWritePin(AnalogPin.P1, back_zero - 50)
        basic.pause(speed)
        pins.servoWritePin(AnalogPin.P0, front_zero - 0)
        pins.servoWritePin(AnalogPin.P1, back_zero + 0)
    }
    if (receivedString == "right") {
        pins.servoWritePin(AnalogPin.P0, front_zero + 50)
        pins.servoWritePin(AnalogPin.P1, back_zero + 50)
        basic.pause(speed)
        pins.servoWritePin(AnalogPin.P0, front_zero + 0)
        pins.servoWritePin(AnalogPin.P1, back_zero - 0)
    }
    if (receivedString == "stop") {
        pins.servoWritePin(AnalogPin.P0, front_zero - 0)
        pins.servoWritePin(AnalogPin.P1, back_zero + 0)
    }
})
