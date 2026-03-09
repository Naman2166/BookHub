package com.bookstore.ai;

public class CohereSummarizeRequest {

    private String text;
    private String length = "medium";
    private String format = "paragraph";

    public String getText() {
        return text;
    }

    public void setText(String text) {
        this.text = text;
    }

    public String getLength() {
        return length;
    }

    public void setLength(String length) {
        this.length = length;
    }

    public String getFormat() {
        return format;
    }

    public void setFormat(String format) {
        this.format = format;
    }
}
