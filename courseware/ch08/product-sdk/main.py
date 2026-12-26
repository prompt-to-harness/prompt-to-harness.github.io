from support.runtime import CONFIG, SETTINGS, TURNS
from support.prompt import instructions
from agents import Agent, Runner
from agents.sandbox.capabilities import Shell


async def ask(question, model, session, audit):
    shell = Shell()
    shell.bind(session)
    agent = Agent(
        name="LeRobot",
        instructions=instructions(),
        model=model,
        tools=shell.tools(),
        model_settings=SETTINGS,
    )
    result = await Runner.run(
        agent, question, max_turns=TURNS, hooks=audit, run_config=CONFIG
    )
    return result.final_output


if __name__ == "__main__":
    from support.demo import demo
    demo(ask)
