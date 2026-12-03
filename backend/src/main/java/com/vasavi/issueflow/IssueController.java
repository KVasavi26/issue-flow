package com.vasavi.issueflow;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;
@RestController @RequestMapping("/api/issues") public class IssueController {
 private final IssueRepository repo;
 public IssueController(IssueRepository repo){this.repo=repo;}
 public record Input(@NotBlank @Size(max=120) String title,@Size(max=2000) String description,@NotNull Issue.Status status,@NotNull Issue.Priority priority){}
 @GetMapping public List<Issue> list(){return repo.findAll();}
 @PostMapping @ResponseStatus(HttpStatus.CREATED) public Issue create(@Valid @RequestBody Input in){return save(new Issue(),in);}
 @PutMapping("/{id}") public Issue update(@PathVariable Long id,@Valid @RequestBody Input in){return save(find(id),in);}
 @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable Long id){repo.delete(find(id));}
 private Issue find(Long id){return repo.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND));}
 private Issue save(Issue issue,Input in){issue.title=in.title().trim();issue.description=in.description();issue.status=in.status();issue.priority=in.priority();return repo.save(issue);}
}
