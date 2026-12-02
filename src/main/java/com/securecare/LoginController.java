
package com.securecare;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class LoginController {

    @GetMapping("/")
    public String login() {
        return "login";
    }

    @GetMapping("/register")
    public String register() {
        return "register";
    }

    @GetMapping("/welcome")
    public String welcome() {
        return "welcome";
    }
    @GetMapping("/patients")
    public String patients() {
        return "patients";
    }
    @GetMapping("/triage")
    public String triage() {
        return "triage";
    }
    @GetMapping("/security")
    public String security() {
        return "security";
    }


}
