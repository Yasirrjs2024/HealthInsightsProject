CREATE DATABASE IF NOT EXISTS healthdb;
USE healthdb;

CREATE TABLE IF NOT EXISTS user
(
    id           INT                                 NOT NULL AUTO_INCREMENT,
    username     VARCHAR(255)                        NOT NULL UNIQUE,
    password     VARCHAR(255)                        NOT NULL,
    email        VARCHAR(255)                        NOT NULL UNIQUE,
    role         ENUM ('patient', 'doctor', 'staff') NOT NULL,
    date_created DATETIME                            NOT NULL,
    PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS health_metric
(
    id          INT         NOT NULL AUTO_INCREMENT,
    user_id     INT         NOT NULL,
    metric_type VARCHAR(50) NOT NULL,
    value       DOUBLE      NOT NULL,
    timestamp   DATETIME    NOT NULL,
    PRIMARY KEY (id),
    FOREIGN KEY (user_id) REFERENCES user (id)
);

CREATE TABLE IF NOT EXISTS log
(
    id             INT         NOT NULL AUTO_INCREMENT,
    user_id        INT         NOT NULL,
    made_by        INT         NOT NULL,
    action         VARCHAR(50) NOT NULL,
    action_details TEXT,
    timestamp      DATETIME    NOT NULL,
    PRIMARY KEY (id),
    FOREIGN KEY (user_id) REFERENCES user (id),
    FOREIGN KEY (made_by) REFERENCES user (id)
);

CREATE TABLE IF NOT EXISTS message
(
    id          INT           NOT NULL AUTO_INCREMENT,
    sender_id   INT           NOT NULL,
    receiver_id INT           NOT NULL,
    content     TEXT          NOT NULL,
    date_sent   DATETIME      NOT NULL,
    is_read     BOOLEAN       NOT NULL DEFAULT FALSE,
    PRIMARY KEY (id),
    FOREIGN KEY (sender_id) REFERENCES user (id) ON DELETE CASCADE,
    FOREIGN KEY (receiver_id) REFERENCES user (id) ON DELETE CASCADE
);
