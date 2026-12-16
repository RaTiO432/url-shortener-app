package com.url.shortener.utils;

import java.math.BigInteger;

public final class Base62Encoder {

    private static final String ALPHABET = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    private static final int BASE = ALPHABET.length();
    private static final int CODE_LENGTH = 6;

    private static final BigInteger SPACE_SIZE = BigInteger.valueOf(BASE).pow(CODE_LENGTH);
    private static final BigInteger MULTIPLIER = BigInteger.valueOf(37_619_842_153L);
    private static final BigInteger OFFSET = BigInteger.valueOf(14_927_361_859L);

    private Base62Encoder() {
    }

    public static String encodeId(long id) {
        if (id < 0) {
            throw new IllegalArgumentException("ID to encode must be non-negative");
        }

        long scrambled = BigInteger.valueOf(id)
                .multiply(MULTIPLIER)
                .add(OFFSET)
                .mod(SPACE_SIZE)
                .longValue();

        return encodeFixedLength(scrambled);
    }

    private static String encodeFixedLength(long number) {
        StringBuilder encoded = new StringBuilder(CODE_LENGTH);
        while (number > 0) {
            int remainder = (int) (number % BASE);
            encoded.append(ALPHABET.charAt(remainder));
            number /= BASE;
        }
        while (encoded.length() < CODE_LENGTH) {
            encoded.append(ALPHABET.charAt(0));
        }
        return encoded.reverse().toString();
    }
}
